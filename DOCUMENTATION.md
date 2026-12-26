# Project Documentation — Ajay Borse Developer Portfolio

Complete file-by-file technical documentation for the **Ajay Borse Developer Portfolio** codebase (React 19 + TypeScript 5.8 + Vite 7 + Tailwind CSS v4).

> **Coverage:** All **26 project files** (excluding `node_modules/` and build output `dist/`).

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Directory Tree](#directory-tree)
3. [Component & Data Flow Diagram](#component--data-flow-diagram)
4. [Root Configuration & Project Files (8)](#root-configuration--project-files)
5. [Static Assets — `public/` (3)](#static-assets--public)
6. [Application Core — `src/` (3)](#application-core--src)
7. [Data Layer — `src/data/` (1)](#data-layer--srcdata)
8. [UI Components — `src/components/` (11)](#ui-components--srccomponents)
9. [Notable Implementation & Maintenance Notes](#notable-implementation--maintenance-notes)

---

## Architecture Overview

This is a single-page editorial portfolio built without client-side routing. All sections render sequentially inside `<main>` in [`src/App.tsx`](src/App.tsx), coordinated by:

- **Smooth Scrolling:** `Lenis` synchronized to GSAP's ticker and `ScrollTrigger.update` (disabled automatically when `prefers-reduced-motion: reduce` is active).
- **Active Navigation Tracking:** `IntersectionObserver` tracks whichever section ID (`hero`, `experience`, `projects`, `tech`, `about`, `credentials`, `contact`) intersects the central viewport band and highlights it in the floating `Dock`.
- **Centralized Content:** All personal details, experience pages, project case studies, tech graph nodes/edges, education, certifications, achievements, and interests live in [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Styling & Motion:** Tailwind CSS v4 (`@tailwindcss/vite`) combined with custom CSS keyframes, glassmorphism utilities, and `@property`-driven conic-gradient animations in [`src/index.css`](src/index.css), plus **Framer Motion** and **GSAP ScrollTrigger**.
- **Shared Modal State:** `resumeOpen` boolean state in `App.tsx` opens [`ResumeModal`](src/components/ResumeModal.tsx) from `Hero`, `CredentialsShowcase`, and `Footer`.

---

## Directory Tree

```text
ajay-borse-portfolio-main/
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
├── DOCUMENTATION.md                  # This file
├── tsconfig.json
├── tsconfig.app.json
├── vite.config.ts
├── public/
│   ├── Ajay_Borse_Resume.pdf
│   └── images/
│       ├── ajay-borse.jpg
│       └── ajay-portrait.jpg
└── src/
    ├── main.tsx
    ├── index.css
    ├── App.tsx
    ├── data/
    │   └── portfolio.ts
    └── components/
        ├── AboutEmber.tsx
        ├── CredentialsShowcase.tsx
        ├── Dock.tsx
        ├── ExperienceJournal.tsx
        ├── Footer.tsx
        ├── Hero.tsx
        ├── ProjectPreviews.tsx
        ├── ProjectsShowcase.tsx
        ├── ResumeModal.tsx
        ├── SparkleIcon.tsx
        └── TechArchitecture.tsx
```

---

## Component & Data Flow Diagram

```mermaid
flowchart TD
    HTML["index.html"] --> MAIN["src/main.tsx"]
    MAIN --> CSS["src/index.css"]
    MAIN --> APP["src/App.tsx"]

    DATA["src/data/portfolio.ts"] --> HERO["Hero.tsx"]
    DATA --> EXP["ExperienceJournal.tsx"]
    DATA --> PROJ["ProjectsShowcase.tsx"]
    DATA --> TECH["TechArchitecture.tsx"]
    DATA --> ABOUT["AboutEmber.tsx"]
    DATA --> CRED["CredentialsShowcase.tsx"]
    DATA --> FOOT["Footer.tsx"]
    DATA --> MODAL["ResumeModal.tsx"]

    APP --> HERO
    APP --> EXP
    APP --> PROJ
    APP --> TECH
    APP --> ABOUT
    APP --> CRED
    APP --> FOOT
    APP --> DOCK["Dock.tsx"]
    APP --> MODAL

    PROJ --> PREV["ProjectPreviews.tsx"]
    HERO --> SPARK["SparkleIcon.tsx"]
    PROJ --> SPARK
    TECH --> SPARK
```

---

## Root Configuration & Project Files

### 1. `.gitignore`
- **Type:** Git configuration (22 lines)
- **Purpose:** Excludes generated, local, and editor-specific files from version control.
- **Ignored patterns:**
  - Dependencies: `node_modules/`
  - Build outputs: `dist/`, `dist-ssr/`
  - Environment files: `.env`, `.env.local`, `.env.*.local`, `*.local`
  - Editor/OS artifacts: `.vscode/`, `.idea/`, `.DS_Store`, `Thumbs.db`
  - Logs: `npm-debug.log*`, `yarn-debug.log*`, `pnpm-debug.log*`, `*.log`

---

### 2. `index.html`
- **Type:** HTML entry point (28 lines)
- **Purpose:** Serves as the Vite SPA shell loaded by the browser.
- **Key details:**
  - Sets `<html lang="en" class="dark">` to enable Tailwind dark mode (`@custom-variant dark`).
  - Defines page `<title>`, SEO `<meta name="description">`, and `<meta name="theme-color" content="#050505" />`.
  - Preconnects to Google Fonts and loads 5 font families:
    - `Caveat` (400–700) — handwritten journal annotations
    - `Cormorant Garamond` (500–700, normal & italic) — editorial serif
    - `Instrument Serif` (normal & italic) — primary display serif
    - `JetBrains Mono` (400–600) — eyebrows, tags, and metadata
    - `Outfit` (300–700) — primary UI and body font
  - Embeds an inline SVG data-URI favicon (italic serif `"A"` on `#050505` rounded square).
  - Applies dark body styling (`bg-[#080808] text-white antialiased`) and mounts `#root` via module script `/src/main.tsx`.

---

### 3. `package.json`
- **Type:** npm manifest (28 lines)
- **Package name / version:** `ajay-borse-portfolio` v`1.0.0` (`"private": true`, `"type": "module"`)
- **Scripts:**
  - `dev` (`vite`) — starts the local Vite development server with HMR.
  - `build` (`tsc -b && vite build`) — runs strict TypeScript project-reference type-checking, then builds the production bundle into `dist/`.
  - `preview` (`vite preview`) — serves the built `dist/` bundle locally for verification.
- **Runtime Dependencies:**
  - `react` (`^19.1.0`) & `react-dom` (`^19.1.0`) — UI library.
  - `framer-motion` (`^12.23.0`) — declarative transitions, spring physics, and modal/tab animations.
  - `gsap` (`^3.13.0`) — `ScrollTrigger` timeline choreography and ticker sync with Lenis.
  - `lenis` (`^1.3.8`) — smooth inertial wheel scrolling.
  - `lucide-react` (`^0.525.0`) — UI icon set.
- **Dev Dependencies:**
  - `vite` (`^7.0.4`), `@vitejs/plugin-react` (`^4.7.0`)
  - `tailwindcss` (`^4.1.11`), `@tailwindcss/vite` (`^4.1.11`)
  - `typescript` (`~5.8.3`), `@types/react` (`^19.1.8`), `@types/react-dom` (`^19.1.6`)

---

### 4. `package-lock.json`
- **Type:** npm lockfile (~86 KB)
- **Purpose:** Pins exact resolved versions, integrity hashes, and dependency trees for reproducible `npm install` builds across environments.

---

### 5. `README.md`
- **Type:** Markdown documentation (191 lines)
- **Purpose:** High-level project overview intended for GitHub visitors. Covers badges, feature summary table, tech stack, featured projects, directory tree, getting started commands, customization guide, responsive/quality notes, and contact details.

---

### 6. `tsconfig.json`
- **Type:** TypeScript root config (4 lines)
- **Purpose:** Solution-style project references configuration used by `tsc -b`. Delegates all source compilation settings to `tsconfig.app.json` via `"references": [{ "path": "./tsconfig.app.json" }]` with `"files": []`.

---

### 7. `tsconfig.app.json`
- **Type:** TypeScript application config (21 lines)
- **Purpose:** Defines strict compiler options for everything inside `src/`.
- **Key settings:**
  - `target: "ES2022"`, `lib: ["ES2022", "DOM", "DOM.Iterable"]`, `module: "ESNext"`
  - `moduleResolution: "bundler"`, `allowImportingTsExtensions: true`, `noEmit: true`
  - `verbatimModuleSyntax: true` — enforces explicit `import type` for type-only imports.
  - `jsx: "react-jsx"` — automatic React JSX transform.
  - Strict checks enabled: `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`.
  - `tsBuildInfoFile` stored inside `./node_modules/.tmp/tsconfig.app.tsbuildinfo`.

---

### 8. `vite.config.ts`
- **Type:** Vite configuration (7 lines)
- **Purpose:** Configures Vite 7 with the React plugin (`@vitejs/plugin-react`) and Tailwind CSS v4 Vite integration (`@tailwindcss/vite`). No custom aliases, proxies, or build overrides are defined.

---

## Static Assets — `public/`

Files in `public/` are copied verbatim to the build root and served at `/` paths.

### 9. `public/Ajay_Borse_Resume.pdf`
- **Type:** PDF document (36,917 bytes)
- **Purpose:** Downloadable and embeddable 1-page resume PDF.
- **Referenced by:** `src/components/ResumeModal.tsx` (`RESUME_URL = '/Ajay_Borse_Resume.pdf'`, `RESUME_FILENAME = 'Ajay_Borse_Resume.pdf'`) and linked from `README.md`.

---

### 10. `public/images/ajay-portrait.jpg`
- **Type:** JPEG image (166,949 bytes)
- **Purpose:** Studio portrait displayed inside the 3D tilt portrait stage in the Hero section.
- **Referenced by:** `src/components/Hero.tsx` (`src="/images/ajay-portrait.jpg"`).

---

### 11. `public/images/ajay-borse.jpg`
- **Type:** JPEG image (85,010 bytes)
- **Purpose:** Additional portrait/photo asset stored in `public/images/`.
- **Referenced by:** **Not currently referenced** in `src/` or `index.html`. Retained in the repository as an unused/alternate image asset.

---

## Application Core — `src/`

### 12. `src/main.tsx`
- **Type:** TypeScript/React entry point (10 lines)
- **Purpose:** Imports global styles (`./index.css`), mounts `<App />` into `#root` via `createRoot`, and wraps it in `<StrictMode>`.

---

### 13. `src/index.css`
- **Type:** Global CSS & Tailwind v4 stylesheet (441 lines)
- **Purpose:** Defines design tokens, custom utilities, skeuomorphic textures, and keyframe animations.
- **Key sections:**
  - **Tailwind setup:** `@import "tailwindcss";` and `@custom-variant dark (&:where(.dark, .dark *));`.
  - **Houdini custom property:** `@property --gradient-angle` enables smooth CSS animation of conic gradients.
  - **CSS variables (`:root`):** Font family stacks (`--font-outfit`, `--font-instrument-serif`, `--font-cormorant`, `--font-mono`, `--font-handwriting`) and palette tokens (`--background: #080808`, `--foreground: #fafafa`, `--card: #141417`, `--surface-hero: #050505`, `--cream: #f2eee6`, `--warm-gold: #c5a880`, `--arch-gold: #d4af37`, `--indigo-accent: #818cf8`, `--amber-accent: #ffa116`, `--blue-accent: #58a6ff`).
  - **Base rules:** Dark canvas, `scroll-behavior: auto` (delegated to Lenis), `overflow-x: clip`, custom slim dark scrollbar.
  - **Typography helpers:** `.font-outfit`, `.font-instrument-serif`, `.font-cormorant`, `.font-mono`, `.font-handwriting`.
  - **Surface utilities:** `.glass`, `.glass-card`, `.ruled-paper` (cream `#f8f4ea` notebook paper with repeating horizontal lines and yellow highlight selection).
  - **Card & portrait rims:** `.project-conic-border` (animated spinning conic border, paused until hover or `[data-active="true"]`) and `.portrait-rim` (continuously spinning indigo/cyan conic border).
  - **Keyframe animations:** `border-spin`, `wave-hand`, `fluid-color`, `fluid-bg-text`, `float-particle`, `twinkle`, `sparkle-float`, `marquee` (normal 28s & fast 18s, pause on hover), `wire-travel` (SVG dashed gold pulse), `flame-flicker`, `ambient-drift`, `portrait-float`, `badge-float-a`, `badge-float-b`, `slow-spin`, `reverse-spin`.
  - **Accessibility:** `@media (prefers-reduced-motion: reduce)` disables all looping CSS animations.

---

### 14. `src/App.tsx`
- **Type:** Root React component (112 lines)
- **Purpose:** Orchestrates the full single-page layout, smooth scrolling, active section tracking, and resume modal state.
- **State & Refs:**
  - `activeSection` (`string`, default `'hero'`) — tracks the visible section for `Dock`.
  - `resumeOpen` (`boolean`, default `false`) — controls `ResumeModal`.
  - `lenisRef` (`Lenis | null`) — holds the Lenis instance for programmatic scrolling.
- **Key logic:**
  - Registers `ScrollTrigger` plugin with GSAP.
  - `useEffect` (Lenis): skips initialization if `prefers-reduced-motion: reduce` matches; otherwise instantiates `Lenis` (`duration: 1.15`, custom exponential ease-out, `smoothWheel: true`), binds `lenis.on('scroll', ScrollTrigger.update)`, drives `lenis.raf(time * 1000)` via `gsap.ticker`, disables lag smoothing, and cleans up on unmount.
  - `useEffect` (Section tracking): attaches an `IntersectionObserver` (`rootMargin: '-42% 0px -48% 0px'`, `threshold: 0.01`) to all 7 IDs in `SECTION_IDS`.
  - `handleNavigate(id)`: smoothly scrolls via `lenisRef.current.scrollTo` (or falls back to native `scrollIntoView({ behavior: 'smooth' })`).
- **Rendered sections:** `Hero`, `ExperienceJournal`, `ProjectsShowcase`, `TechArchitecture`, `AboutEmber`, `CredentialsShowcase`, `Footer`, `Dock`, `ResumeModal`.

---

## Data Layer — `src/data/`

### 15. `src/data/portfolio.ts`
- **Type:** TypeScript data module (421 lines)
- **Purpose:** Single source of truth for all portfolio content, structured with TypeScript interfaces.
- **Exported constants & types:**
  | Export | Type | Contents |
  | :--- | :--- | :--- |
  | `PROFILE` | object | Name, role, tagline, email, phone/href, location, availability, social URLs (`linkedin`, `github`, `substack`), `aboutNarrative`, and `aboutShort`. |
  | `JournalEntry` | interface | Schema for each Field Journal page (`pageNum`, `dateLabel`, `tag`, `title`, `subtitle`, `bullets`, optional `stickyNote`, `handwriting`, optional `highlight`, optional `techChipList`, `footerNote`). |
  | `JOURNAL_PAGES` | `JournalEntry[]` | 6 pages: (01) Kantex Technologies internship, (02) Auth/RBAC & auditability, (03) Automated verification (`62 / 62` tests), (04) MIT-WPU Placement Cell Member, (05) Academic journey & ideathon/hackathon wins, (06) Core Engineering Stack index card with 18 tech chips. |
  | `ProjectItem` | interface | Schema for each case study (`id`, `number`, `title`, `subtitle`, `duration`, `accent`, `accentSoft`, `gradientBg`, `description`, `highlights`, `tech`, optional `liveUrl`, `githubUrl`, `previewType`). |
  | `PROJECTS` | `ProjectItem[]` | 3 case studies: Expense Voucher Management System (`voucher`, indigo `#4f46e5`), StockMind AI (`stockmind`, emerald `#10B981`, live URL), Dairy ERP System (`dairy`, rose `#E11D48`, live URL). |
  | `TechColumnKey` | union type | `'frontend' \| 'languages' \| 'backend' \| 'storage' \| 'tools'`. |
  | `TechNode` | interface | Node metadata (`id`, `label`, `column`, `row`, `color`, `shortIcon`, `orbitX`, `orbitY`). |
  | `TECH_COLUMNS` | array | 5 column headers with horizontal percentage positions (`14%`, `32%`, `50%`, `68%`, `86%`). |
  | `TECH_NODES` | `TechNode[]` | 20 technology nodes (4 per column) with both Stage 1 orbit coordinates and Stage 2 column/row indices. |
  | `TECH_CONNECTIONS` | `[string, string][]` | 26 directed node pairs defining the SVG bezier architecture wires. |
  | `EDUCATION` | array | 2 entries: MCA at MIT-WPU Pune (`Grade: A`) and BCA at North Maharashtra University (`CGPA: 7.60`). |
  | `CERTIFICATIONS` | array | 5 entries: BCG X GenAI, AI in Action, Cisco Networking Basics, Java Spring Framework 101, Deloitte Data Analytics. |
  | `ACHIEVEMENTS` | array | 4 entries: Ideathon Winner, Hackathon Finalist, Class Representative, Kantex Internship. |
  | `INTERESTS` | `string[]` | 8 focus area pills displayed in the Education tab. |
  | `EXTRA_TOOLS` | `string[]` | 7 daily tools shown below the tech architecture canvas / grid. |

---

## UI Components — `src/components/`

### 16. `src/components/Hero.tsx`
- **Type:** Section component (`#hero`, 506 lines)
- **Props:** `{ onExploreWork: () => void; onOpenResume: () => void }`
- **Key features:**
  - **HTML5 Canvas Bokeh Backdrop:** Draws drifting radial-gradient twilight orbs (22 on mobile, 42 on desktop) in violet, indigo, amber, emerald, rose, and cyan with `'screen'` compositing plus 16 warm dust particles, DPI-scaled up to `2×`.
  - **Editorial Left Column:**
    - Live announcement pill for StockMind AI with floating `SparkleIcon` accents and dual-arrow hover slide animation.
    - Display headline combining `Outfit` medium and `Instrument Serif` italic.
    - Intro copy with waving hand animation (`.animate-wave`).
    - Morphing **Let's Connect** CTA (`AnimatePresence` switches between the primary pill and an expanded social action bar containing Email, LinkedIn, GitHub, Substack, and Close button).
    - Secondary **Resume** button triggering `onOpenResume`.
  - **Animated 3D Portrait Stage (Right Column):**
    - Uses Framer Motion `useMotionValue`, `useSpring`, and `useTransform` to tilt the card (`rotateY: [-8, 8]`, `rotateX: [7, -7]`) and move a dynamic radial glass sheen following the pointer.
    - Surrounded by pulsing indigo/cyan aurora blur, rotating dashed orbital SVG ring with glowing beacon dots, floating sparkles, `.portrait-rim` animated conic border, and two counter-bobbing glass badges (`Available for Work` and `Full-Stack · AI/ML`).
  - **Scroll Cue:** Subtle centered `Scroll to explore` button on `sm+` triggering `onExploreWork`.

---

### 17. `src/components/ExperienceJournal.tsx`
- **Type:** Section component (`#experience`, 380 lines)
- **Internal helper:** `JournalPageFace({ entry, side })` — renders a single ruled paper page with vertical red margin line, inner gutter shadow (when part of a spread), uppercase date/tag header, `Instrument Serif` heading, amber highlight strip, bullet list, optional masking-tape sticky note callout, optional paperclip-pinned tech index card (Page 06), `Caveat` handwritten quote, footer note, page number, and curled corner decoration on right pages.
- **Responsive pagination:**
  - **Desktop (`lg+`):** 2-page spread (`01 / 03`, tracked by `desktopSpread`) with center metallic binder rings and subtle 3D `rotateY` flip transitions.
  - **Tablet / Mobile (`< lg`):** Single-page view (`01 / 06`, tracked by `mobilePage`) with left-edge metallic rings and horizontal slide transitions.
- **Binder styling:** Dark leather outer frame (`#1c1714`), bronze side clasps on `sm+`, dashed amber leather stitching, cream paper stack rim, pagination dots, and Prev/Next controls.

---

### 18. `src/components/ProjectsShowcase.tsx`
- **Type:** Section component (`#projects`, 299 lines)
- **Internal helpers:**
  - `ProjectCardVisual({ project, isActive, compact })` — renders a clickable card wrapped in `.project-conic-border`, displaying a soft corner ambient glow, project number/duration, title, rotating corner arrow badge, and a 2-layer 3D perspective `ProjectDashboardPreview` (recessed translucent depth layer behind sharp foreground dashboard). Links to `project.liveUrl ?? project.githubUrl`.
  - `ProjectDetails({ project })` — renders the accent subtitle pill, `Instrument Serif` title, description, 4 `SparkleIcon`-bulleted highlights, tech chips, and Live Demo / View GitHub buttons.
- **Responsive layouts:**
  - **Desktop (`lg+`):** Sticky `3fr / 2fr` split showcase. Left column scrolls vertically with `22vh` gaps between cards; an `IntersectionObserver` (`rootMargin: '-38% 0px -38% 0px'`) updates `activeIndex`, crossfading the sticky right-hand `ProjectDetails` panel and animated step indicator bar.
  - **Mobile / Tablet (`< lg`):** Stacked vertical `<article>` cards showing visual + details together.

---

### 19. `src/components/ProjectPreviews.tsx`
- **Type:** Visual mockup component (322 lines)
- **Props:** `{ type: 'voucher' | 'stockmind' | 'dairy' }`
- **Purpose:** Renders coded, crisp high-DPI SaaS dashboard previews inside `ProjectsShowcase` instead of static screenshots.
- **Preview variants:**
  1. **`voucher` (Expense Voucher Management System):** Indigo-themed window (`kantex-vouchers.app`) with `RBAC · JWT` badge, 3 KPI tiles (`1,248`, `100%`, `62 / 62`), recent approvals table (`EV-2094`–`EV-2097`), and an SVG digital signature sign-off box.
  2. **`stockmind` (StockMind AI):** Emerald-themed window (`stockmind-ai.vercel.app`) with `~74% Accuracy` badge, inline SVG area/line forecast chart (historical solid line + dashed T+1 prediction), and a sample stock watchlist (`TCS.NS`, `INFY.NS`, `HDFC.NS`, `RELI.NS`).
  3. **`dairy` (Dairy ERP System):** Rose-themed window (`dairy-erp-alpha.vercel.app`) with `Spring Boot ERP` badge, 3 KPI cards (`1,420 L`, `312`, `Ready`), Morning vs Evening yield grouped bar chart (AM rose / PM amber across M–S), and module status list.

---

### 20. `src/components/TechArchitecture.tsx`
- **Type:** Section component (`#tech`, 367 lines)
- **Purpose:** Scroll-driven interactive technology ecosystem visualization using GSAP `ScrollTrigger`.
- **Desktop / Tablet (`md+`):**
  - Pinned full-screen stage (`end: '+=2200'`, `scrub: 0.9`, `anticipatePin: 1`) controlled via `gsap.matchMedia()` for `(min-width: 768px)`.
  - **Deterministic starfield:** 42 twinkling stars placed mathematically (no hydration/render randomness).
  - **SVG Bezier wires:** Computes cubic bezier curves connecting the 26 pairs in `TECH_CONNECTIONS` across column coordinates (`rowsY = [34, 48, 62, 76]`). Each wire renders a dashed grey base stroke plus an animated gold `#d4af37` traveling pulse (`.wire-pulse`).
  - **3 Timeline stages:**
    1. **Orbiting ellipse:** 20 nodes placed at `(orbitX%, orbitY%)` around the gradient `"the Craft"` heading.
    2. **5-column architecture graph:** Crossfades heading to `"the Tech Stack i use"`, eases nodes into 5 columns (`FRONTEND & UI`, `LANGUAGES`, `CORE & BACKEND`, `DATA & ORM`, `TOOLS & AI`), fades in column headers and bezier wires, then holds for readability.
    3. **Vortex exit:** Fades wires/labels/title out and pulls all nodes inward to `(50%, 50%)` scaled down to `0.25`.
  - **Daily tools strip:** Renders `EXTRA_TOOLS` pills near the bottom (cleared above the floating `Dock`).
- **Mobile (`< 768px`):** Clean static 2-column grid of all 20 nodes plus centered `EXTRA_TOOLS` pills. Both desktop and mobile wrappers stay mounted and are toggled via Tailwind (`hidden md:block` / `md:hidden`) so GSAP's injected `pin-spacer` DOM wrapper never clashes with React reconciliation during live viewport resizing.

---

### 21. `src/components/AboutEmber.tsx`
- **Type:** Section component (`#about`, 217 lines)
- **Purpose:** Interactive editorial biography featuring an ember torch spotlight reveal.
- **State:** `torchActive`, `fullReveal`, `cursor` (`x`, `y`, `localX`, `localY`), and `textCursor` (`{ x, y } | null`).
- **Key features:**
  - 20 deterministically positioned rising warm-gold dust particles (`.animate-float-particle`).
  - 500px radial orange/gold ambient glow following the cursor while `torchActive` is true.
  - Interactive laurel-wreath flame button (`Flame` icon with `.animate-flame` flicker) that activates the torch on hover and toggles `fullReveal` on click.
  - **Dual-layer narrative:** Base dimmed `Instrument Serif` text (`text-[#F2EEE6]/22`) overlaid with a bright `#F2EEE6` copy masked by a `210px` radial gradient centered on `textCursor` (using both `maskImage` and `WebkitMaskImage`).
  - Accessible one-tap toggle pill (`Illuminate Full Story` / `Dim Spotlight`) for keyboard and touch users.
  - Quiet bottom metadata strip (`MCA · MIT-WPU, Pune`, location, `Class Representative (CR)`).

---

### 22. `src/components/CredentialsShowcase.tsx`
- **Type:** Section component (`#credentials`, 304 lines)
- **Props:** `{ onOpenResume: () => void }`
- **State:** `tab` (`'certifications' | 'education'`, default `'certifications'`).
- **Dynamic theming:** Accent switches smoothly between Amber `#ffa116` (`Certifications & Honors`) and Blue `#58a6ff` (`Education & Profiles`).
- **Layout:** Asymmetric `1fr / 340px` desktop grid (`grid-cols-1 lg:grid-cols-[1fr_340px]`):
  - **Header:** Title + pill tab toggle + `Resume PDF` button.
  - **Left main panel:** Profile strip with scrolling status marquee, switching via `AnimatePresence` between:
    - *Certifications tab:* 2-column grid of 5 `CERTIFICATIONS` cards + 2-column grid of 4 `ACHIEVEMENTS` cards.
    - *Education tab:* Stacked `EDUCATION` cards (highlights, scores, durations) + `INTERESTS` pill cloud + verified social profile links (`GitHub`, `LinkedIn`, `Substack`).
  - **Right sidebar:** 3 stacked highlight stat cards that swap values dynamically based on the active tab (`5`, `62 / 62`, `~74%` vs `Grade A`, `7.60`, `3`).

---

### 23. `src/components/Dock.tsx`
- **Type:** Navigation component (206 lines)
- **Props:** `{ activeSection: string; onNavigate: (id: string) => void }`
- **Nav items (7):** `Home` (`hero`), `Experience` (`experience`), `Projects` (`projects`), `Tech Stack` (`tech`), `About` (`about`), `Credentials` (`credentials`), `Contact` (`contact`).
- **Desktop / Tablet (`md+`):**
  - Fixed bottom-center pill dock with macOS-style proximity magnification inside internal `DockIcon`.
  - Distance within `140px` of `mouseX` scales each button smoothly from `42px` up to `64px` using quadratic falloff (`42 + ratio * ratio * 22`).
  - Hover tooltips float above each icon; active section displays a glowing cyan-to-indigo pill indicator underneath.
- **Mobile (`< md`):**
  - Fixed bottom-center circular FAB (`Menu` / `X` toggle).
  - Expands a compact horizontal glass icon bar above the FAB; automatically closes on section selection or any window scroll event.

---

### 24. `src/components/Footer.tsx`
- **Type:** Section component (`#contact`, 270 lines)
- **Props:** `{ onNavigate: (id: string) => void; onOpenResume: () => void }`
- **Internal helper:** `AnimatedFooterLink` — dual-layer text link where the zinc label slides upward out of view on hover while an indigo duplicate slides up into place.
- **Key features:**
  - Rounded dark container card (`rounded-[2.2rem] sm:rounded-[2.5rem]`) with top indigo blur glow.
  - Large `"Let's make it happen!"` CTA block with `Get In Touch` (`mailto:`) pill and one-click **Copy Email** button (using `navigator.clipboard.writeText` with a `Check` / `"Email Copied!"` toast state for 2.2s, falling back to `mailto:` if clipboard fails).
  - Full-width scrolling marquee banner (`Open to Work • Available for Hire`).
  - 4-column grid: Brand bio + availability badge + location/email/phone, plus `General`, `Explore`, and `More` link columns.
  - Copyright bar (`pb-28 sm:pb-32` to clear the fixed `Dock`) and faint oversized `AJAY BORSE` background watermark.

---

### 25. `src/components/ResumeModal.tsx`
- **Type:** Modal dialog component (126 lines)
- **Exports:** `RESUME_URL` (`'/Ajay_Borse_Resume.pdf'`), `RESUME_FILENAME` (`'Ajay_Borse_Resume.pdf'`), `ResumeModal`.
- **Props:** `{ open: boolean; onClose: () => void }`
- **Key features:**
  - Accessible dialog (`role="dialog"`, `aria-modal="true"`).
  - Locks body scrolling (`document.body.style.overflow = 'hidden'`) and binds `Escape` key to close while open; restores previous overflow on close/unmount.
  - Backdrop click dismisses modal; inner panel stops click propagation.
  - Header with title/metadata, `Open Tab` link, `Download` button, and `X` close button.
  - Embedded PDF viewer using `<iframe src="/Ajay_Borse_Resume.pdf#view=FitH" />`.
  - Footer helper bar offering a fallback direct download link for browsers/devices with limited inline PDF preview support.

---

### 26. `src/components/SparkleIcon.tsx`
- **Type:** Presentational SVG component (23 lines)
- **Props:** `{ className?: string; size?: number; color?: string }` (defaults: `''`, `18`, `'currentColor'`).
- **Purpose:** Renders a reusable decorative 4-point concave star/sparkle SVG (`aria-hidden="true"`). Used in `Hero`, `ProjectsShowcase`, and `TechArchitecture`.

---

## Notable Implementation & Maintenance Notes

1. **Unused image asset:** `public/images/ajay-borse.jpg` (85 KB) is not referenced anywhere in `src/` or `index.html`. Only `ajay-portrait.jpg` is rendered (in `Hero.tsx`).
2. **Hardcoded URLs & strings outside `portfolio.ts`:**
   - `Hero.tsx` hardcodes the StockMind AI URL (`https://stock-predictor-o486.vercel.app/login`) and the `"Available for Work"` badge text rather than referencing `PROJECTS` / `PROFILE.availability`.
   - `Footer.tsx` hardcodes the StockMind AI URL, Dairy ERP URL, and copyright year `2026`.
3. **Smooth scrolling in Footer `Explore` links:** `Footer.tsx` links under `Explore` use plain anchor hrefs (`#experience`, `#projects`, `#tech`, `#about`) instead of calling `onNavigate(...)` through Lenis. Since `html { scroll-behavior: auto }` is set for Lenis compatibility, those links jump abruptly compared to `Dock` clicks and the `Back to Top` button.
4. **Unused cursor fields in `AboutEmber.tsx`:** `cursor` state stores `{ x, y, localX, localY }`, though only `localX` and `localY` are used to position the spotlight div.
5. **Minor README discrepancy:** `README.md` lists `git clone https://github.com/jiteshborse/ajay-borse-portfolio.git` in its setup snippet, while `PROFILE.socials.github` points to `https://github.com/ajay-borse`. `README.md` also omits `public/images/ajay-borse.jpg` from its folder tree.
6. **GSAP / React resize safety:** `TechArchitecture.tsx` intentionally keeps both desktop and mobile markup mounted and switches visibility via CSS media classes (`hidden md:block` / `md:hidden`), preventing React DOM reconciliation errors caused by GSAP ScrollTrigger's injected `pin-spacer` wrapper when resizing across the `768px` breakpoint.
