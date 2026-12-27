# واژیار | VazhYar

A Persian-first bilingual English-learning platform for Persian speakers.

## English curriculum

The learning-path page (`/path`) now contains a structured curriculum map of **264 lessons** across six stages:

| Level | Units | Lessons | Intended entry point |
|---|---:|---:|---|
| A0 / Pre-A1 | 16 | 64 | Absolute beginners, including learners who do not know the alphabet |
| A1 | 20 | 40 | Learners who can read and form very simple sentences |
| A2 | 20 | 40 | Learners who can manage familiar everyday exchanges |
| B1 | 20 | 40 | Independent communication on familiar topics |
| B2 | 20 | 40 | More fluent communication and complex texts |
| C1 | 20 | 40 | Advanced, flexible academic and professional use |
| **Total** | **116** | **264** | **A0 / Pre-A1 through C1** |

Each level includes its intended prerequisites, level outcome, unit goals, unit descriptions, lesson titles and lesson-specific learning descriptions. Opening a lesson shows its objective, the unit concept, an English example and a suggested practice activity. The existing interactive A0 learning workspace remains accessible from A0 lesson pages.

The 264 entries are the curriculum map and lesson specifications. Full authored content (following LESSON-STANDARD) is expanding for A1 (12 lessons complete with examples, dialogue, reading, listening, questions, production, speaking and mastery checklist). Higher levels and full audio/assessment still require further work. Progress currently uses localStorage; Supabase sync is prepared. IELTS preparation is a separate supplementary track, not a CEFR level and not included in the 264 count.

## Product principles

- Persian-first experience with correct RTL/LTR support.
- UI language is independent from learning-content language.
- User-selectable light and dark themes.
- Responsive desktop and mobile layouts.
- Accessibility, security, and SEO considered from the beginning.
- Private learner and admin areas must not be indexed.
- Learning content is organized by level prerequisites and measurable outcomes.

## Development

Run `npm install`, then `npm run dev`.

Never commit secrets, service-account files, private keys, or production credentials.

## Authentication

Email OTP sign-in is implemented. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example` and `docs/AUTHENTICATION-SETUP.md`). Without them the login button still appears but will report that Supabase is not configured.
