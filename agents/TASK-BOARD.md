# TASK BOARD — VazhYar

Updated: 2026-12-17

## Done
- [x] Functional App shell with React Router, theme toggle (light/dark), RTL/LTR UI switch
- [x] Home page with hero, navigation to Courses and Learning Path
- [x] Wired CoursesPage + CourseLibrary + CourseSwitcher
- [x] Base styles.css
- [x] Unify A0 learning path — all A0 lessons now open the interactive A0Course (removes dual-path confusion)

## Next priorities
- [ ] Expand authored lessons for A1/A2 according to LESSON-STANDARD
- [ ] Connect Supabase auth (see supabase/schema.sql and docs/AUTHENTICATION-SETUP.md)
- [ ] Improve English text direction (always LTR for English content) — partial; continue in components
- [ ] Add real progress sync when auth is ready
- [ ] Strengthen public pages SEO and content
- [ ] Add more production writing/speaking exercises in early A0 lessons

## Notes
Frontend is runnable locally with `npm install && npm run dev`.
A0 path is now single and interactive for better beginner experience.
