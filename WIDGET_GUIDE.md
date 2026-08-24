# Widget conventions

Every interactive widget on this site follows the same pattern. The exemplar
is `src/components/widgets/expression-kinetics/` — read all four files there
before building a new one.

## Files per widget (directory `src/components/widgets/<slug>/`)

1. `model.js` — ALL the mathematics, as pure plain-ESM functions (no React, no
   TypeScript syntax, no DOM). Import shared code from
   `../../../lib/dynamics/rk4.js`, `models.js`, `rng.js`. This file is imported
   by both the React component and the node test, so it must run under plain
   Node 18 (`node --test`).
2. `<PascalCaseName>.tsx` — the React island. Default export, no props.
   All interface state via React hooks. Import controls and plotting helpers
   from `../ui` (Slider, Toggle, SegButtons, Axes, linePath, plotScales,
   scale, ticks, fmtTick, COLORS, MARGIN).
3. `Widget.astro` — static wrapper, copy the exemplar exactly, changing only
   the slug and component import. It pulls title/caption/breaks from
   `../registry`.
4. Test: `scripts/tests/<slug>.test.mjs` — pins the model against the
   analytical result named in the registry's `testedAgainst` field. Import the
   widget's own `model.js`. Must pass with
   `node --test scripts/tests/<slug>.test.mjs`.

## Hard rules

- No new npm dependencies. No canvas libraries, no chart libraries — SVG via
  the shared helpers.
- Stochastic widgets use the seeded PRNG (`mulberry32` from
  `src/lib/dynamics/rng.js`), never `Math.random()`, so tests are
  deterministic and the browser demo is reproducible (expose a "re-run with
  new seed" button that increments the seed if you want variety).
- Statistical computations (p-values etc.) are implemented in `model.js` and
  pinned in the test against reference values computed with scipy
  (`python3 -c "..."` is available for generating reference constants — put
  the scipy one-liner in a comment next to the constants).
- Plot area: `viewBox="0 0 640 360"` with `plotScales(640, 360, xd, yd)`
  unless the widget genuinely needs another shape (the phase plane is square:
  560×520). Always `className="w-full h-auto"` on the `<svg>`.
- Colours only from `COLORS` in `../ui`: accent (primary curve), nullcline
  (secondary curve), unstable (errors/thresholds/"wrong" analyses), muted,
  grid, ink.
- Accessibility: every `<svg>` has `role="img"` (or `role="application"` if
  it captures pointer events) and a meaningful, state-dependent `aria-label`.
  Interactive SVG elements are keyboard-operable (tabIndex, arrow keys,
  Enter). Any animation is skipped when
  `window.matchMedia('(prefers-reduced-motion: reduce)').matches` — compute
  the final state and draw it at once (see PhasePortraitHero for the
  pattern).
- End the component with a one-or-two-sentence `<p className="text-sm
  text-ink-muted mt-2">` guiding what to try, like the exemplar.
- Text inside plots: `fontSize={11}`, `fill={COLORS.muted}`,
  `className="num"` for numbers.

## What NOT to touch

Do not edit `src/pages/widgets.astro`, `registry.ts`, `ui.tsx`, shared lib
files, any session content, or another widget's directory. Do not run
`astro build` or `npm install`. Integration is done centrally after all
widgets land. Your definition of done: your four files exist, your test
passes under `node --test`, and your `.tsx` uses only imports listed above.
