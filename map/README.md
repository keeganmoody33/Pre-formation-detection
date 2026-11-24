# Map

Replays six real MSO formations on a timeline so you can watch pre-formation signals converge.

## Run

```bash
npm install
npm run dev
```

Other scripts: `npm run test` (convergence and date-filter tests), `npm run lint`, `npm run build` (static output in `dist/`).

## How it works

- `src/data/seed-msos.json` holds the six formations and their signal events. Every event cites a `source_url`.
- `src/lib/convergence.ts` finds the first moment two signals from the same company land within 90 days and 50 miles. That is where the MSO crystallizes on the map.
- The timeline scrubs from 2012 to 2025. Signals at or before the scrub date are shown.

## Add a formation

Add an entry to `seed-msos.json` that matches the `MSO` type in `src/types/mso.ts`. Give every signal a real `source_url`.
