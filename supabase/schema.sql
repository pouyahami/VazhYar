-- VazhYar content, question bank and progress schema.
-- Safe to run more than once. Paste into Supabase -> SQL Editor.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------- content
create table if not exists public.levels (
  code        text primary key,
  name_fa     text not null,
  name_en     text not null default '',
  description text not null default '',
  entry       text not null default '',
  outcome     text not null default '',
  position    int  not null default 0
);

create table if not exists public.units (
  id          uuid primary key default gen_random_uuid(),
  level_code  text not null references public.levels(code) on delete cascade,
  title       text not null,
  overview    text not null default '',
  goal        text not null default '',
  example     text not null default '',
  position    int  not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists units_level_idx on public.units(level_code, position);

do $$ begin
  create type public.lesson_status as enum ('draft', 'published', 'archived');
exception when duplicate_object then null;
end $$;

create table if not exists public.lessons (
  id           uuid primary key default gen_random_uuid(),
  unit_id      uuid references public.units(id) on delete set null,
  level_code   text not null references public.levels(code) on delete cascade,
  slug         text not null,
  title        text not null,
  summary      text not null default '',
  body         jsonb not null default '{}'::jsonb,
  status       public.lesson_status not null default 'draft',
  position     int  not null default 0,
  published_at timestamptz,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now(),
  unique (level_code, slug)
);
create index if not exists lessons_unit_idx on public.lessons(unit_id, position);
create index if not exists lessons_status_idx on public.lessons(status);

create table if not exists public.lesson_revisions (
  id         bigserial primary key,
  lesson_id  uuid not null references public.lessons(id) on delete cascade,
  snapshot   jsonb not null,
  editor     text not null default 'owner',
  created_at timestamptz not null default now()
);
create index if not exists lesson_revisions_lesson_idx on public.lesson_revisions(lesson_id, created_at desc);

-- ---------------------------------------------------------- question bank
create table if not exists public.questions (
  id          uuid primary key default gen_random_uuid(),
  level_code  text references public.levels(code) on delete set null,
  skill       text not null default 'grammar',
  difficulty  smallint not null default 2 check (difficulty between 1 and 5),
  kind        text not null default 'choice',
  prompt      text not null,
  options     jsonb not null default '[]'::jsonb,
  answer      jsonb not null default '{}'::jsonb,
  explanation text not null default '',
  tags        text[] not null default '{}',
  status      public.lesson_status not null default 'draft',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists questions_filter_idx on public.questions(level_code, skill, difficulty);

-- -------------------------------------------------------------- learners
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  locale       text not null default 'fa',
  role         text not null default 'learner',
  status       text not null default 'active',
  created_at   timestamptz not null default now()
);

create table if not exists public.lesson_progress (
  user_id      uuid not null references auth.users(id) on delete cascade,
  lesson_id    uuid not null references public.lessons(id) on delete cascade,
  status       text not null default 'started',
  score        smallint,
  completed_at timestamptz,
  updated_at   timestamptz not null default now(),
  primary key (user_id, lesson_id)
);
create index if not exists lesson_progress_lesson_idx on public.lesson_progress(lesson_id);

create table if not exists public.learning_events (
  id         bigserial primary key,
  user_id    uuid references auth.users(id) on delete set null,
  kind       text not null,
  lesson_id  uuid references public.lessons(id) on delete set null,
  payload    jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists learning_events_kind_idx on public.learning_events(kind, created_at desc);
create index if not exists learning_events_user_idx on public.learning_events(user_id, created_at desc);

-- --------------------------------------------------------------- auditing
create table if not exists public.admin_audit_logs (
  id         bigserial primary key,
  actor      text not null default 'owner',
  action     text not null,
  entity     text not null,
  entity_id  text,
  diff       jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists units_touch on public.units;
create trigger units_touch before update on public.units for each row execute function public.touch_updated_at();
drop trigger if exists lessons_touch on public.lessons;
create trigger lessons_touch before update on public.lessons for each row execute function public.touch_updated_at();
drop trigger if exists questions_touch on public.questions;
create trigger questions_touch before update on public.questions for each row execute function public.touch_updated_at();

-- ------------------------------------------------------------------- RLS
alter table public.levels           enable row level security;
alter table public.units            enable row level security;
alter table public.lessons          enable row level security;
alter table public.lesson_revisions enable row level security;
alter table public.questions        enable row level security;
alter table public.profiles         enable row level security;
alter table public.lesson_progress  enable row level security;
alter table public.learning_events  enable row level security;
alter table public.admin_audit_logs enable row level security;

-- Published content is public. Everything else is written by the admin API
-- with the service role key, which bypasses RLS.
drop policy if exists levels_read on public.levels;
create policy levels_read on public.levels for select using (true);

drop policy if exists units_read on public.units;
create policy units_read on public.units for select using (true);

drop policy if exists lessons_read on public.lessons;
create policy lessons_read on public.lessons for select using (status = 'published');

drop policy if exists questions_read on public.questions;
create policy questions_read on public.questions for select using (status = 'published');

drop policy if exists profiles_self on public.profiles;
create policy profiles_self on public.profiles for select using (auth.uid() = id);
drop policy if exists profiles_self_update on public.profiles;
create policy profiles_self_update on public.profiles for update using (auth.uid() = id);

drop policy if exists progress_self on public.lesson_progress;
create policy progress_self on public.lesson_progress for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists events_insert on public.learning_events;
create policy events_insert on public.learning_events for insert with check (auth.uid() = user_id);

create or replace view public.level_overview as
select l.code, l.name_fa, l.position,
       count(distinct u.id) as units,
       count(distinct s.id) filter (where s.status = 'published') as published_lessons
from public.levels l
left join public.units u on u.level_code = l.code
left join public.lessons s on s.level_code = l.code
group by l.code, l.name_fa, l.position
order by l.position;
