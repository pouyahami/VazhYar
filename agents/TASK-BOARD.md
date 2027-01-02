# TASK BOARD — VazhYar

Updated: 2026-12-31

## Done
- [x] Functional App shell with React Router, theme toggle (light/dark), RTL/LTR UI switch
- [x] Home page with hero, navigation to Courses and Learning Path
- [x] Wired CoursesPage + CourseLibrary + CourseSwitcher
- [x] Base styles.css + English LTR enforcement
- [x] Interactive A0 course with alphabet, writing, speaking practice
- [x] Authored sample lessons for key A0 and select higher levels
- [x] Curriculum map of 264 lessons (A0–C1)
- [x] Agent team system for ongoing content production
- [x] Unify A0 learning path (prefer interactive A0Course as primary; authored samples as supplements)
- [x] Connect Supabase auth (email OTP login/register UI + AuthProvider; requires VITE_SUPABASE_* env vars)
- [x] Improve English text direction (always LTR for English content via CSS + dir attributes)
- [x] Added full curated content for A1 lessons a1-01-01 to a1-04-02 (word order through weekly schedule)
- [x] Expanded full authored lessons for A1 up to a1-08-02 (adjectives, comparatives, superlatives) — now 16 curated lessons
- [x] Added full authored content for a1-09-01 to a1-10-02 (past of be, regular past simple)

## Next priorities
- [ ] Expand full authored lessons for remaining A1 (a1-11-01 onward) and A2 according to LESSON-STANDARD
- [ ] Add real progress sync when auth is ready (localStorage works now; Supabase lesson_progress table ready)
- [ ] Strengthen public pages SEO and content
- [ ] Add more production/speaking exercises per Learner A0 feedback
- [ ] Record real audio for early A0 lessons (replace or supplement SpeechSynthesis)

## Notes
Frontend is runnable locally with `npm install && npm run dev`.
Progress is tracked in localStorage; auth integration is the next major engineering step.
Content generation continues via the agents system in /agents.
Latest addition: curated content for a1-09-01 to a1-10-02 (was/were, regular past -ed) following LESSON-STANDARD. Total curated A1 lessons now 20.
