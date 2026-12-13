<div align="center">

<p align="center">
  <img src="./assets/readme/hero.gif" width="100%" alt="NutriPulse — Good nutrition, in your rhythm. Interactive Next.js 16 workspace featuring daily macro overview, Ocular AI scanner, and 52-week habit heatmap.">
</p>

<p align="center">
  <img src="./assets/readme/typing-pulse.svg" width="92%" alt="Vision Scanner · Macro Canvas · Gemini Coach · 52-Week Habits">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/AMD_Slingshot-'26-23896D?style=for-the-badge&logo=amd&logoColor=white" alt="AMD Slingshot '26"/>
  <img src="https://img.shields.io/badge/Next.js-16.2.1-0B1611?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.2.1"/>
  <img src="https://img.shields.io/badge/React-19.2.4-142920?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19.2.4"/>
  <img src="https://img.shields.io/badge/Prisma-7.10_SQLite-142920?style=for-the-badge&logo=prisma&logoColor=81E6D9" alt="Prisma 7 SQLite"/>
  <img src="https://img.shields.io/badge/Vitest-3%2F3_Passing-31A77D?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest 3 of 3 Passing"/>
</p>

<p align="center">
  <a href="#-live-workspaces">Live Workspaces</a> •
  <a href="#-architecture--stack">Architecture &amp; Stack</a> •
  <a href="#-macro-engine--verification">Macro Engine &amp; Tests</a> •
  <a href="#-quickstart--blueprint">Quickstart &amp; Blueprint</a>
</p>

<p align="center">
  <img src="./assets/readme/wave-divider.gif" width="100%" alt="Animated NutriPulse emerald wave divider">
</p>

</div>

**NutriPulse** is a responsive food-intelligence and personal nutrition workspace built inside [`nutripulse/`](./nutripulse) with **Next.js 16 App Router, React 19, TypeScript 5, Tailwind CSS 4, GSAP, Framer Motion, Three.js / React Three Fiber, `@dnd-kit`, and Prisma 7**. It turns meal logging and habit tracking into tactile, fast-feedback web interfaces across five interactive routes.

---

<a id="-live-workspaces"></a>
<p align="center">
  <img src="./assets/readme/sec-01-showcase.svg" width="100%" alt="01 Live Product Showcase: Real running interfaces across all 5 routes">
</p>

<p align="center">
  <img src="./assets/readme/showcase-wall.png" width="100%" alt="Captured live NutriPulse application screenshots showing the Home dashboard, Ocular AI Scanner match result, Draggable Macro Canvas plate totals, 52-Week Habit Heatmap, and Gemini Direct Link coach.">
</p>

<p align="center">
  <img src="./assets/readme/bento-features.svg" width="100%" alt="Bento grid of NutriPulse's four interactive nutrition workspaces: Vision Scanner, Macro Canvas, Gemini Coach, and Habit Heatmap">
</p>

<details>
<summary><strong>Explore All 5 Implemented Routes &amp; Component Behavior</strong> — Click to expand</summary>

| Route | Source File | Interactive Behavior Verified in App |
| :--- | :--- | :--- |
| **`/`** | [`nutripulse/src/app/page.tsx`](./nutripulse/src/app/page.tsx) | Renders `HeroSection` with GSAP staggered entry, `72%` (`1,440 / 2,000 kcal`) daily ring, macro dot breakdown (`Protein 82g · Carbs 148g · Fats 46g`), and 4 toolkit cards. |
| **`/scanner`** | [`nutripulse/src/app/scanner/page.tsx`](./nutripulse/src/app/scanner/page.tsx) | Reticle target-lock viewport with animated scan beam; executing a scan calls `getScanResult()` and animates the clinical macro card (`CHICKEN TIKKA KEBAB`, `98.5% confidence`, `450 kcal`). |
| **`/canvas`** | [`nutripulse/src/app/canvas/page.tsx`](./nutripulse/src/app/canvas/page.tsx) | Accessible `@dnd-kit/core` draggable pantry (`Chicken Breast`, `Brown Rice`, `Broccoli`, `Almonds`) + tap-to-add buttons updating `calculateMacros()` live in an `aria-live="polite"` panel. |
| **`/coach`** | [`nutripulse/src/app/coach/page.tsx`](./nutripulse/src/app/coach/page.tsx) | Interactive `Gemini Direct Link` chat log with typing indicator and contextual local responses for meal balance, pizza servings, protein distribution (`20-35g/meal`), and breakfast builds. |
| **`/habits`** | [`nutripulse/src/app/habits/page.tsx`](./nutripulse/src/app/habits/page.tsx) | Scrollable 52-week (`364`-day) consistency heatmap (`0-4` intensity scale), `64-day streak` banner, weekly momentum synopsis, and `Iron Reactor` 30-day protein achievement card. |

</details>

---

<a id="-architecture--stack"></a>
<p align="center">
  <img src="./assets/readme/sec-02-arch.svg" width="100%" alt="02 Architecture and Flow: Next.js 16 App Router, Engine and Data Model">
</p>

### System & Route Topology (Adaptive Light / Dark)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/arch-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/arch-light.svg">
    <img src="./assets/readme/arch-light.svg" width="100%" alt="NutriPulse System Architecture showing Next.js 16 routes, GSAP and dnd-kit UI layer, core macro calculation engine, and Prisma 7 SQLite schema">
  </picture>
</p>

### Interactive User & Macro Calculation Flow (Adaptive Light / Dark)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/flow-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/flow-light.svg">
    <img src="./assets/readme/flow-light.svg" width="100%" alt="NutriPulse user flow connecting Scanner, Macro Canvas, Coach, and Habit Heatmap to the nutrition engine and Prisma schema">
  </picture>
</p>

<p align="center">
  <img src="./assets/readme/tech-stack.svg" width="100%" alt="NutriPulse verified technology stack: Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Prisma 7, SQLite, GSAP 3.14, Framer Motion, Three.js, Google AI SDK, Firebase 12, and Vitest 4">
</p>

<details>
<summary><strong>Inspect Prisma 7 SQLite Data Schema (<code>nutripulse/prisma/schema.prisma</code>)</strong> — Click to expand</summary>

```prisma
model User {
  id               String     @id @default(cuid())
  email            String     @unique
  name             String?
  medicalBaseline  String?    // E.g., 'Hypertension, Low Protein'
  dailyCalorieGoal Int        @default(2000)
  meals            MealLog[]
  habits           HabitLog[]
}

model FoodItem {
  id        String  @id @default(cuid())
  name      String  @unique
  calories  Int
  protein   Float
  carbs     Float
  fat       Float
  imageIcon String?
}

model MealLog {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  foodName  String
  calories  Int
  protein   Float
  carbs     Float
  fat       Float
  createdAt DateTime @default(now())
}

model HabitLog {
  id     String   @id @default(cuid())
  userId String
  user   User     @relation(fields: [userId], references: [id])
  date   DateTime @default(now()) // Store strictly as YYYY-MM-DD
  score  Int      // 0-4 scale for the heatmap
  notes  String?
}
```

</details>

---

<a id="-macro-engine--verification"></a>
<p align="center">
  <img src="./assets/readme/sec-03-code.svg" width="100%" alt="03 Code and Verification: Macro Math, Quality Gates and Test Suite">
</p>

Every meal built on `/canvas` is summed in [`nutripulse/src/lib/nutrition.ts`](./nutripulse/src/lib/nutrition.ts) using standard Atwater energy factors:

$$\text{kcal} = \sum_{i} \left(4 \cdot \text{Protein}_i + 4 \cdot \text{Carbs}_i + 9 \cdot \text{Fat}_i\right)$$

<table>
<tr>
<td width="50%" valign="top">

#### Core Engine (`src/lib/nutrition.ts`)
<p align="center">
  <img src="./assets/readme/code-nutrition.png" width="100%" alt="Syntax-highlighted source code of calculateMacros and getScanResult in src/lib/nutrition.ts">
</p>

</td>
<td width="50%" valign="top">

#### Pantry Energy Breakdown
<p align="center">
  <img src="./assets/readme/pantry-macros.svg" width="100%" alt="Horizontal bar chart comparing calculated calories per serving for Brown Rice (214.4 kcal), Almonds (174.0 kcal), Chicken Breast (156.4 kcal), and Broccoli (37.9 kcal)">
</p>

</td>
</tr>
</table>

#### Live Typecheck & Unit Test Verification (`npm run typecheck; npm test`)

<p align="center">
  <img src="./assets/readme/tests-demo.gif" width="96%" alt="Terminal recording running TypeScript typecheck and Vitest test suite inside nutripulse, passing 3 of 3 tests">
</p>

---

<a id="-quickstart--blueprint"></a>
<p align="center">
  <img src="./assets/readme/sec-04-setup.svg" width="100%" alt="04 Getting Started and Blueprint: Local Setup and Master Cloud Architecture">
</p>

### Quick Start (Local Development)

<p align="center">
  <img src="./assets/readme/terminal-setup.svg" width="96%" alt="Simulated setup terminal showing cd nutripulse, npm install, and npm run dev">
</p>

```powershell
# 1. Enter the Next.js workspace
cd nutripulse

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **[`http://localhost:3000`](http://localhost:3000)** in your browser.

### Quality Checks & Repository Structure

| Command | Tool | Verified Scope |
| :--- | :--- | :--- |
| `npm run lint` | ESLint (`eslint-config-next`) | Lint rules across `src/` |
| `npm run typecheck` | TypeScript (`tsc --noEmit`) | Strict type validation |
| `npm test` | Vitest (`vitest run`) | Unit tests in `src/lib/nutrition.test.ts` (3/3 passing) |
| `npm run build` | Next.js (`next build`) | Production bundle check (note: `next/font/google` requires outbound access to Google Fonts) |

<details>
<summary><strong>Repository Directory Tree &amp; Environment Notes</strong> — Click to expand</summary>

```text
AMD-2026/
├── assets/readme/                 # Visual diagrams, live screenshots, GIFs, and editable sources
├── nutripulse/                    # Active Next.js 16 + React 19 + Prisma 7 application
│   ├── prisma/
│   │   └── schema.prisma          # User, FoodItem, MealLog, HabitLog SQLite models
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx           # / — Daily nutrition overview + toolkit cards
│   │   │   ├── scanner/page.tsx   # /scanner — Ocular AI Scanner demo
│   │   │   ├── canvas/page.tsx    # /canvas — @dnd-kit draggable Macro Canvas
│   │   │   ├── coach/page.tsx     # /coach — Gemini Direct Link chat workspace
│   │   │   └── habits/page.tsx    # /habits — 52-week consistency heatmap
│   │   ├── components/            # HeroSection, AppHeader, PageShell
│   │   ├── lib/                   # nutrition.ts, nutrition.test.ts, utils.ts
│   │   └── types/                 # nutrition.ts (FoodItem, MacroResult)
│   ├── package.json
│   └── prisma.config.ts
├── NutriPulse_MASTER_PRD.docx     # Synthesized competition PRD
├── NutriSense_AI_PRD.docx         # Original GCP + Food Intelligence PRD
├── project instructions.docx      # Submission instructions
├── extract.py                     # DOCX -> output.txt extractor utility
└── README.md
```

**Environment & Privacy:**
- [`nutripulse/prisma.config.ts`](./nutripulse/prisma.config.ts) reads `DATABASE_URL` from `nutripulse/.env` (excluded via `nutripulse/.gitignore`). Never commit real credentials or API keys.
- All 5 interactive routes work locally out of the box with deterministic demo data and zero external API keys required.

</details>

<details>
<summary><strong>Current Build vs. Master Competition Blueprint (<code>NutriPulse_MASTER_PRD.docx</code>)</strong> — Click to expand</summary>

This repository includes both the **working Next.js 16 frontend prototype** (`nutripulse/`) and the **Master PRD specifications** (`NutriPulse_MASTER_PRD.docx`, `NutriSense_AI_PRD.docx`):

| Capability | Current Local Workspace (`nutripulse/`) | Master PRD Target Blueprint |
| :--- | :--- | :--- |
| **Frontend & UI** | Next.js 16, React 19, Tailwind 4, GSAP, Framer Motion, `@dnd-kit`, Three.js / R3F | Turborepo monorepo with D3 spring rings, i18n (`EN/HI/TA/AR/ES`), RTL |
| **Food Scanner** | Interactive `/scanner` reticle + simulated `98.5%` match (`getScanResult()`) | Client TF.js MobileNet pre-screen + GCS Signed URL + Cloud Vision + Gemini Pro |
| **AI Coach** | Interactive `/coach` UI with keyword-aware instant replies | NestJS SSE streaming (`text/event-stream`) + 4-layer context prompt + RateLimitGuard |
| **Data & Analytics** | Prisma 7 SQLite schema (`User`, `FoodItem`, `MealLog`, `HabitLog`) | Cloud SQL PostgreSQL (USDA 500K+) + Firestore + Memorystore Redis + BigQuery + Cloud KMS |

</details>

---

<div align="center">
  <a href="https://github.com/oil-oil/beautify-github-readme"><img src="./assets/readme/made-with.svg" width="300" alt="README made with beautify-github-readme"></a>
</div>
