# AI Rules & Development Guidelines for VazhYar (واژیار)

VazhYar is a Persian-first, bilingual English-learning platform designed for Persian speakers, spanning CEFR levels from absolute beginner (A0) to advanced (C1).

---

## 1. Tech Stack (Core Technologies)

- **React 19 & TypeScript**: Component-driven UI with strong type safety and modern React paradigms.
- **Vite**: Ultra-fast build tool, HMR dev server, and production asset bundler.
- **Path-based Client Routing**: Clean URL routing (`/courses`, `/path`, `/practice`, `/assessment`, etc.) configured in `src/App.tsx`.
- **Custom Tokenized CSS & Glassmorphism System**: Dedicated design tokens (`src/styles.css`, `src/brand-refresh.css`, `src/learning-refresh.css`) with light/dark theme support, smooth transitions, and hardware-accelerated animations.
- **Persian-First & Bilingual (RTL / LTR)**: Native RTL layout support powered by the `Vazirmatn` font for Persian and `Inter` / `Space Grotesk` for English, with dynamic `dir` and `lang` switching.
- **Supabase**: Backend-as-a-Service for authentication (email OTP & Google OAuth), relational database (PostgreSQL), and profile/progress sync.
- **Lucide React**: Primary vector iconography library across the navigation, learner dashboard, and admin tools.
- **Country Flag Icons**: Vector SVG flags (`country-flag-icons`) for language selectors and cultural context.
- **Web Audio & Speech APIs**: Native browser SpeechSynthesis and Audio APIs for real-time word pronunciation and listening practice.
- **3D & Creative Canvas Integration**: Support for CSS 3D transforms, Canvas visualizers, and interactive 3D libraries (Three.js / Spline).

---

## 2. Library Selection & Architecture Rules

### Routing & Navigation
- **Use**: Route handling managed via `src/App.tsx` and standard browser history navigation.
- **Rule**: Keep public routes crawlable with proper meta tags; keep learner workspace and admin routes marked `noindex,nofollow`.

### UI Components & Styling
- **Use**: Native CSS design tokens and utility classes already established in `src/styles.css` and `src/brand-refresh.css`.
- **Rule**: Do not mix external UI frameworks that fight the custom design tokens. Use CSS variables (`--bg`, `--surface`, `--grad-brand`, `--line`, etc.) to guarantee consistent light and dark mode behavior.
- **Rule**: Always preserve Persian typography rules (`font-family: var(--font-fa)`) and ensure correct `rtl` mirroring for icons, borders, and margins.

### Icons & Imagery
- **Use**: `lucide-react` for all functional UI icons.
- **Use**: `country-flag-icons` for country/language badges.
- **Rule**: Avoid arbitrary third-party icon fonts. Keep icons accessible with `aria-hidden="true"` or matching labels.

### 3D Graphics & Animations
- **Use Spline (`@splinetool/react-spline`)**: For pre-modeled 3D characters, interactive mascots, or floating badges that need lightweight web export.
- **Use Three.js / React Three Fiber (`@react-three/fiber`, `@react-three/drei`)**: For complex 3D scenes, particle audio visualizers, or interactive 3D learning maps/islands.
- **Use CSS 3D Transforms / Perspective**: For interactive tilt cards, 3D button depths, and flips. Prefer pure CSS 3D for simple interactions to maximize performance on mobile devices.
- **Rule**: Always wrap 3D animations and heavy motion with `prefers-reduced-motion` checks and lazy-load 3D canvas components.

### Backend & Authentication
- **Use**: `@supabase/supabase-js` initialized through `src/lib/supabase.ts`.
- **Rule**: Never expose service role keys on client files. Client auth should use public anon keys with Row-Level Security (RLS) on Supabase tables.

### Sound & Interactive Practice
- **Use**: Browser `window.speechSynthesis` for synthesized British/American audio pronunciation, and HTML5 `<audio>` elements for curated lesson recordings.
- **Use**: Web Audio API (`AudioContext`) for pronunciation waveform feedback and sound effects.

### Data & Curriculum Structure
- **Use**: Type-safe data models located under `src/data/` (`curriculum.ts`, `a0LessonContent.ts`, `a1LessonContent.ts`, etc.).
- **Rule**: Keep educational curriculum models decoupled from UI presentation components.

<!-- nitro:start -->

## Nitro Server Layer

This project has a Nitro server layer for backend API routes. A `nitro.config.ts` at the app root sets `serverDir: "./server"` — do not move or remove it.

### vite.config.ts

`vite.config.ts` already imports `nitro` from `"nitro/vite"` and registers `nitro()` as the LAST entry in the `plugins` array. Do not move it earlier — it must run after Vite's module-transform middleware, otherwise Nitro's SPA fallback intercepts Vite internal URLs (`/src/*.tsx`, `/@vite/client`, `/@react-refresh`, `/@fs/*`) and returns `index.html`, breaking the preview.

### Version and deployment compatibility

- Nitro v3 requires Vite `^7` or `^8`; keep the Vite and `@vitejs/plugin-react` versions compatible. This project uses Vite 8 and the matching React plugin.
- Render serves this project as a static site from `./dist`. Keep `nitro.config.ts` `output.publicDir` set to `./dist` unless the Render service's publish path is deliberately changed too.

### API Route Conventions

- Write routes in `server/routes/api/` (NEVER top-level `/api/`).
- Dynamic routes: `[param].ts`. Method-specific: `hello.get.ts`, `hello.post.ts`.
- Runtime config: `useRuntimeConfig()` (env vars prefixed with `NITRO_`).

### Imports — read carefully

Imports come from two different sources:

- `defineHandler` and `useRuntimeConfig` are imported from **`"nitro"`**.
- **Every request/response helper comes from `"nitro/h3"`** — Nitro v3 re-exports h3 utilities through that subpath. Common ones: `readBody`, `readValidatedBody`, `getQuery`, `getRouterParam`, `getRouterParams`, `createError`, `sendError`, `setResponseStatus`, `getRequestHeaders`, `getRequestURL`, `setCookie`, `getCookie`, `deleteCookie`.

Worked example — `server/routes/api/todos.post.ts`:

```ts
import { defineHandler } from "nitro";
import { readBody, createError } from "nitro/h3";

export default defineHandler(async (event) => {
  const body = await readBody<{ title?: string }>(event);
  if (!body?.title) {
    throw createError({ statusCode: 400, statusMessage: "title is required" });
  }
  return { ok: true, title: body.title };
});
```

### Server-side packages

Any package used inside `server/` (database drivers like `@neondatabase/serverless`, auth SDKs, third-party API clients) must be in `package.json`. Add it before writing the first server file that imports it. NEVER import these from `src/` — code under `src/` ships to the browser, so importing server packages there leaks them and usually breaks the build.

### Common mistakes

- `import { readBody } from "nitro"` → wrong. h3 utilities are not exported from `"nitro"`. Use `"nitro/h3"`.
- `import { readBody } from "h3"` → wrong. Even though Nitro is built on h3, you import through `"nitro/h3"` (the version Nitro re-exports), not `"h3"` directly.
- `nitro()` placed before `react()` in `plugins` → wrong. Must be the LAST entry, otherwise the SPA fallback intercepts Vite internals.
- Omitting `nitro()` from `vite.config.ts` entirely → `/api/*` returns `index.html` instead of JSON.
- Importing server-only packages or referencing server-only env vars (`process.env.DATABASE_URL`, secrets) from `src/` → wrong. The Vite client bundle is public; this leaks them. Server code lives in `server/` only.

<!-- nitro:end -->
