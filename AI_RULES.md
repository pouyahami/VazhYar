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
