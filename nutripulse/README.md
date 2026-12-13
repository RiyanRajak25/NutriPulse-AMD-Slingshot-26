# NutriPulse

NutriPulse is a responsive Next.js nutrition experience with:

- a meal scanner demonstration
- a local nutrition coach conversation
- a 52-week habit heatmap
- a keyboard-accessible and drag-enabled macro canvas

## Development

```powers
npm install
npm run dev
```

Open `http://localhost:3000`.

## Validation

```powershell
npm run lint
npm run typecheck
npm test
npm run build
```

## Configuration

Prisma configuration uses `DATABASE_URL` from `.env`. Do not commit real secrets.
