# Vazhyar immersive redesign — implementation brief

Status: isolated implementation branch; production `main` remains untouched.
Branch: `redesign/immersive-vazhyar`

## Product direction
Create a premium, immersive English-learning product for Persian-speaking learners. The experience should feel like a carefully art-directed learning application, not a generic marketing template with purple gradients.

## Visual system
- Core palette: midnight navy / ink, violet as the signature accent, restrained electric-lilac highlights, warm off-white text.
- Surfaces: layered translucent panels with deliberate depth, fine borders, soft ambient light and readable contrast. Avoid excessive glass blur.
- Typography: Persian-first RTL typography paired with a clean Latin sans-serif. English examples, inputs, labels, and phonetic strings must be explicitly LTR.
- Shape language: confident rounded geometry, precise spacing, subtle orbital / spatial motifs; avoid random floating cards.
- Motion: purposeful transitions, hover depth, progress feedback and restrained parallax. Respect prefers-reduced-motion and keep mobile performance in mind.
- 3D: use a small number of high-quality interactive scenes that explain learning progress / language concepts. Avoid making every card a 3D object. Provide CSS/static fallbacks and lazy-load expensive scenes.

## Experience principles
1. The first screen must immediately explain what Vazhyar does and why it is different.
2. Every visual element must support a learning task, trust, or navigation.
3. Show real product UI rather than fake metrics or decorative dashboard data.
4. Distinguish preview/demo data from actual learner progress.
5. Keep signup, login, Google OAuth, email verification, course access, admin access, and Supabase integration intact.
6. Do not silently change route names, lesson IDs, progress storage contracts, or database schemas during visual work.
7. Mobile is a first-class layout, not a squeezed desktop page.

## Implementation sequence
### Phase 1 — visual foundation
- Audit current tokens, typography, responsive breakpoints and shared primitives.
- Establish semantic color, spacing, radius, elevation, motion and typography tokens.
- Consolidate duplicate overrides only where safe; avoid broad destructive CSS replacement.

### Phase 2 — public homepage
- Rebuild the hero composition with a single purposeful interactive 3D focal point.
- Improve proof, learning-method explanation, course path, skill areas and CTA hierarchy.
- Use honest content and accessible fallbacks.

### Phase 3 — learner dashboard and lesson shell
- Rework information hierarchy, progress, next action, skill overview and lesson navigation.
- Preserve current lesson identifiers and existing learning behavior.
- Standardize RTL Persian content and LTR English content.

### Phase 4 — responsive and accessibility pass
- Test 1440px desktop, 1024px tablet, 390px mobile and narrow mobile.
- Check keyboard focus, contrast, reduced motion, overflow and touch targets.

### Phase 5 — quality gate
- Run typecheck, tests and production build.
- Inspect actual desktop and mobile renders.
- Open a draft PR for review. Do not merge or deploy without explicit approval.

## Non-goals for this branch
- No migration away from Render.
- No changes to Supabase credentials, auth providers, SMTP, database policies or schemas.
- No edits to the private legacy repository.
- No curriculum rewrite bundled into visual refactoring; curriculum work remains a separate tracked workstream.
- No production deploy from this branch.
