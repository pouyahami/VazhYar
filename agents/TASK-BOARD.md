# TASK BOARD — VazhYar

Updated: 2026-12-28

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
- [x] Added full curated content for A1 lessons a1-01-01 (word order), a1-02-01 (Present Simple habits), a1-03-01 (negatives with don't/doesn't)
- [x] Added full curated content for A1 lessons a1-03-02 (questions with Do/Does), a1-04-01 (time expressions at/in/on), a1-04-02 (weekly schedule with sequence)
- [x] Added full curated content for A1 lessons a1-05-01 (Present Continuous form), a1-05-02 (uses of Present Continuous), a1-06-01 (Simple vs Continuous), a1-06-02 (stative verbs)
- [x] Added full curated content for A1 lessons a1-07-01 (there is / there are), a1-08-01 (can / can't)

## Next priorities
- [x] Expanded full authored lessons for first several A1 lessons according to LESSON-STANDARD
- [ ] Expand full authored lessons for remaining A1/A2 according to LESSON-STANDARD
- [ ] Add real progress sync when auth is ready (localStorage works now; Supabase lesson_progress table ready)
- [ ] Strengthen public pages SEO and content
- [ ] Add more production/speaking exercises per Learner A0 feedback
- [ ] Record real audio for early A0 lessons (replace or supplement SpeechSynthesis)

## Notes
Frontend is runnable locally with `npm install && npm run dev`.
Progress is tracked in localStorage; auth integration is the next major engineering step.
Content generation continues via the agents system in /agents.
Latest addition: two more complete A1 lessons (there is/are and can/can't) following LESSON-STANDARD. Total curated A1 lessons now 5 (a1-01-01 to a1-03-01).
