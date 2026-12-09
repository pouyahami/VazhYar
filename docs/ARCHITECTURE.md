# VazhYar platform architecture

## Delivery phases
1. **Platform shell (current):** brand system, responsive public pages, path-based navigation, locale/theme controls, authentication UI, placement UI preview, learner workspace and admin workspace.
2. **Identity and data foundation:** API service, PostgreSQL, secure sessions, email verification, password reset, Google OAuth, role-based access control.
3. **Learning engine:** CEFR-aligned level map, skill-specific objectives, course/lesson model, interactive exercises, feedback and progress events.
4. **Assessment engine:** question bank, 36-item mixed-difficulty placement flow, answer persistence, scoring calibration, skill estimates and confidence ranges, optional speaking/writing assessment.
5. **Practice and retention:** active recall, spaced review, difficulty ratings, review scheduling and progress tests.
6. **Operations and launch:** admin audit trail, backups, monitoring, accessibility review, performance, SEO and production deployment.

## Frontend structure
- React + TypeScript + Vite.
- Responsive CSS design tokens and component patterns.
- Path-based public and private pages; static host fallback is configured.
- Locale is independent of course language; RTL/LTR is set at the document root.
- Light/dark theme preference is stored locally.
- UI preview states are explicitly labelled; no fake authentication or persisted learning results are presented as real.

## Core domain entities
- users: identity, email, password hash or external identity reference, verification state, status, timestamps.
- profiles: display name, locale, timezone, optional profile preferences.
- user_goals: goal type, target date, daily time commitment, preferred skills.
- roles, permissions, user_roles: access control.
- cefr_levels: level code, level definition, prerequisites, learning outcomes.
- assessments, assessment_attempts, assessment_questions, assessment_answers: versioned tests and immutable attempt records.
- skill_scores: skill-specific estimate, confidence, assessment source and timestamp.
- learning_paths, path_items: personalized sequence and learner-specific adjustments.
- courses, units, lessons, exercises: authored learning content (content phase deferred).
- learning_events, lesson_progress: progress and mastery signals.
- review_items, review_events: spaced-repetition schedule and recall outcomes.
- achievements, user_achievements: milestones.
- admin_audit_logs: security-relevant administrative actions.

## Assessment integrity
A 36-question objective test is a useful starting signal, not proof of full CEFR proficiency. Keep reading, listening, grammar and vocabulary estimates distinct. Speaking and writing need separate tasks or review. Store assessment version, scoring model, confidence and attempt history. Allow retesting without silently overwriting previous results.

## API boundaries
Suggested service areas: identity, profiles, goals, assessments, question bank, levels, learning paths, content, progress, reviews, achievements, admin and analytics. Validate all inputs server-side and authorize every record access against the authenticated user or explicit admin permission.

## Current limitations
The repository currently contains the frontend platform shell only. Authentication, database, email, OAuth, AI services, actual lesson content, real assessment scoring and production analytics are not connected yet.
