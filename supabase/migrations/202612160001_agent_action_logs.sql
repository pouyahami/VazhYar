-- Audit trail for AI-agent actions. No browser policies are granted;
-- access is restricted to the service-role-backed agent gateway.
create table if not exists public.agent_action_logs (
  id         bigserial primary key,
  actor_id   uuid references auth.users(id) on delete set null,
  action     text not null,
  entity     text not null,
  entity_id  text,
  created_at timestamptz not null default now()
);

create index if not exists agent_action_logs_created_idx
  on public.agent_action_logs(created_at desc);
create index if not exists agent_action_logs_entity_idx
  on public.agent_action_logs(entity, entity_id);

alter table public.agent_action_logs enable row level security;

comment on table public.agent_action_logs is
  'Immutable audit trail for restricted Dify agent content operations; queried only by trusted server functions.';
