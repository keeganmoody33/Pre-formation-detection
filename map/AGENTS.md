# MSO Intelligence Platform

Intersection-based, pre-formation MSO detection visualization. Vite + React + TypeScript. Deployable to Vercel.

## Stack

- Vite + React 18 + TypeScript (strict, no `any`)
- Leaflet (map engine, GeoJSON US states — no tile provider)
- Zustand (state management, selector-based)
- Framer Motion (crystallization animation only)
- Vitest (testing)
- CSS Modules + CSS custom properties (Vite Lightning CSS)

## Commands

```bash
npm run dev      # Vite dev server
npm run test     # Vitest run
npm run build    # Production build
npm run lint     # ESLint + tsc --noEmit
```

## Repo Layout

```
src/
  components/        # React components (CSS Modules co-located)
  lib/               # Pure functions + tests
    convergence.ts
    convergence.test.ts
  stores/            # Zustand stores
    timelineStore.ts
    mapStore.ts
  data/              # Static seed data
    seed-msos.json
    us-states.geo.json
  styles/            # Global CSS variables + resets
    tokens.css
    global.css
  types/             # TypeScript interfaces
    mso.ts
```

## Design Tokens (in :root)

- `--bg-base: #0F0E0C`, `--bg-elevated: #1A1815`, `--text-primary: #F4F1EA`
- `--accent: #D4A574`, `--mso-crystallized: #F0C896`
- `--font-display: 'Fraunces'`, `--font-ui: 'Inter'`, `--font-mono: 'JetBrains Mono'`
- `--ease-emphasis: cubic-bezier(0.32, 0.72, 0, 1)`, `--motion-cinematic: 840ms`

## Architectural Rules

1. CSS Modules only. No inline styles.
2. Zustand stores use selectors. No Context for shared state.
3. All map rendering via Leaflet + GeoJSON. No tile providers.
4. Framer Motion used ONLY for crystallization pulse + panel slide.
5. Every signal event cites a source_url. No fabricated URLs.
6. Convergence is derived, not stored. Computed at render time.

## Forbidden

- No `any` types. Strict TypeScript.
- No localStorage / sessionStorage.
- No tile providers (Mapbox, CartoDB, Stadia, etc.).
- No glassmorphism, blur filters, blue-tech defaults.
- No Tailwind, Bootstrap, Sass, Less.

## Done-When

1. `npm run dev` starts with zero console errors.
2. GeoJSON US states render with `--bg-elevated` fill, `--border-subtle` stroke.
3. Timeline scrubber 2012–2025 scrubs at 60fps.
4. Signal events fade onto map chronologically with 80ms stagger.
5. agilon health, GI Alliance, and Privia Health crystallize correctly.
6. Clicking crystallized MSO opens 480px feature panel with Fraunces headline.
7. `npm run test` exits 0 (convergence + date-filter suites).
8. `npm run lint` exits 0.
