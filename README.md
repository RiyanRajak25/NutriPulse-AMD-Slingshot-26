# NutriPulse

NutriPulse is a responsive nutrition dashboard built with Next.js, React, Tailwind CSS,
GSAP, and dnd-kit. It includes a meal scanner demo, nutrition coach demo, habit
heatmap, and draggable macro canvas.

## Run locally

```powershell
cd nutripulse
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Project structure

- `src/app` — Next.js routes and layouts
- `src/components` — shared application components
- `src/lib` — pure helpers and application utilities
- `src/types` — shared TypeScript types
- `prisma` — nutrition application data schema

## Environment

The Prisma configuration reads `DATABASE_URL` from `.env`. Keep real credentials out
of source control. The current interactive routes provide local demo behavior and do
not require external API credentials.
