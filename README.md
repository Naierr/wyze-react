# Wyze Bundle Builder

A multi-step bundle builder with a live review panel beside it, rebuilt from the
Figma as a working React prototype. Pick cameras, a plan, sensors and extra
protection on the left; watch the configured system — line items, totals, savings —
update live on the right.

Built with **Vite + React + TypeScript**, Tailwind + SCSS, and React Context. No UI
kit — every element is hand-built from the design.

## Run it

Requires Node 18+.

```bash
npm install
npm run dev      # → http://localhost:5173
```

Other scripts:

```bash
npm run build    # typecheck (tsc) + production build to dist/
npm run preview  # serve the production build
npm run test     # unit tests (Vitest) for the pricing/selection logic
npm run lint     # eslint
```

It builds and runs from a clean clone.

## What's implemented

Everything in the brief:

- **4-step accordion** — Cameras (open on load), Plan, Sensors, Add extra protection.
  Each step shows `STEP X OF 4`, an icon, the title, and a state indicator: open ⇒
  "N selected" + up-caret, collapsed ⇒ down-caret. The open step ends with a
  `Next: …` button that advances to the following step. The open step lifts onto the
  blue panel from the design.
- **Product cards**, fully data-driven — optional discount badge, image, title,
  description + "Learn More", colour selector, quantity stepper, and compare-at +
  active pricing. Cards with quantity > 0 get the purple selected border. Products
  without a badge / variants / discount simply render without them (e.g. the doorbell).
- **Per-variant quantities** — each colour has its own count. The card's stepper is
  bound to the active chip: add 2 Black, switch to White, and the stepper reads
  White's count (1) while the 2 Black are untouched and shown as their own line on
  the right. The review panel renders one line per variant with quantity > 0.
- **Live review panel** — items grouped under Cameras / Sensors / Accessories / Plan,
  each with a thumbnail, name, its own stepper and pricing, plus the shipping row,
  satisfaction-guarantee badge, financing line, total (pre-discount struck through),
  savings callout, Checkout, and Save-for-later.
- **Steppers kept in sync** — the card and the review line share one source of truth
  (the bundle context), so editing either updates the other and the totals.
- **"N selected" counter** — distinct products with quantity > 0 in that step.
- **Persistence** — "Save my system for later" writes the configuration to
  `localStorage`; on reload / return it's restored exactly. (See the decision below.)
- **Responsive** — two columns on desktop (review is a sticky sidebar); collapses to
  a single column with the review beneath the builder at ≤1024px; phone layout with
  the "Let's get started!" heading and a 2-up card grid.
- **Checkout** — placeholder confirmation ("🎉 Order placed!").

## Architecture

```
src/
  data/
    catalog.json        ← the single data source: steps, products, variants,
                          shipping, guarantee, seed selections
    catalog.ts          ← typed loader (swap for a fetch and nothing else changes)
  types/bundle.ts       ← domain types (IProduct, IVariant, ICatalog, …)
  contexts/
    BundleContext.tsx   ← reducer + useBundle() hook + localStorage save/restore
  utils/
    selection.ts        ← pure derivations: per-variant qty, step counts,
                          review lines, totals
    selection.test.ts   ← unit tests for that logic
    format.ts           ← currency formatting
  components/            ← one folder per component: index.tsx + styles.scss + types.ts
    BundleBuilder/       ← the two-column layout
    Builder/             ← the left accordion column
    BuilderStep/ StepHeader/
    ProductCard/ VariantSelector/ QuantityStepper/ PriceTag/ Badge/
    ReviewPanel/ ReviewSection/ ReviewLine/ ReviewSummary/
    icons/               ← inline SVGs (caret, +/−)
  tokens/               ← CSS-variable design tokens (colours, spacing, radii, type)
  styles/global.scss    ← Tailwind layers + base
```

**State.** One cross-cutting concern — the bundle configuration, shared by the
builder and the review panel — so it lives in a small React Context backed by a
`useReducer`, not Redux (single domain, no async). The reducer holds a flat
`selectionKey → quantity` map (`"productId::variantId"`, or just `productId` for a
variant-less product); everything else (counts, review lines, totals, selected
state) is **derived** from that map by the pure helpers in `utils/selection.ts`. No
duplicated state means the two columns can't drift.

**Data-driven.** No per-product markup. `ProductCard` and the review render entirely
from `catalog.json`; adding a product or a colour is a data edit. Serving the JSON
from an API would be a one-line change in `catalog.ts`.

**Styling.** Tailwind utilities composed into flat, kebab-case SCSS classes via
`@apply`, with design values pulled from CSS-variable tokens. Desktop-first
breakpoints (`max-width`), so the unprefixed styles are the desktop target.

## Decisions & tradeoffs

- **Vite SPA, not Next.** The brief asks for a React prototype with no SSR / routing
  / SEO needs, so a Vite SPA is the lighter, more honest fit.
- **Persistence is explicit (the link), not autosave.** The brief frames it as
  "configure → **save** → leave → return," so "Save my system for later" is the save
  trigger and the system is restored on load. Auto-persisting on every change would
  be a one-line move (call `saveForLater` from the reducer effect) if continuous save
  is preferred. The link shows a "Saved ✓" confirmation until the next edit.
- **Totals are computed, so the Figma's numbers don't all reconcile — by design.**
  The mock's per-line and grand-total numbers are placeholders that don't add up
  (e.g. Pan v3 shows `$34.98`/unit on the card but `$47.98` for ×2 in the review).
  Since the brief requires the total to *recalculate as quantities change*, unit
  prices are the source of truth and every line total, grand total, savings and
  financing line is derived. The result is internally consistent and updates live;
  the seeded view matches the design's structure and per-unit prices, but the grand
  total is the computed figure rather than the mock's static `$187.89`.
- **The monthly plan is excluded from the one-time total** and shown as its own
  `/mo` line — a recurring subscription doesn't belong in a one-time hardware total.
  Financing is `activeTotal / 12`.
- **Variant swatches are colour chips, not per-colour photos.** The design chips show
  a small per-colour product thumbnail, but only one render per product was provided,
  so a colour swatch keyed to the variant stands in. Each review line also shows its
  colour so two variant lines of one product are distinguishable.
- **Font.** The design is Gilroy (commercial, not redistributable). The clone ships
  **Plus Jakarta Sans** (close geometric, same weights) via `@fontsource`, wired
  through a `--font-gilroy` variable so dropping in the licensed Gilroy is a one-line
  swap — see [`src/fonts/README.md`](src/fonts/README.md).
- **One asset cleanup.** The provided `wize-cam-v4.png` had the "Save 22%" badge baked
  into the image, which collided with the data-driven `Badge`. I erased the baked
  badge from that one PNG so all badges render uniformly from data. (Pan v3's
  `360°/180°` are product feature annotations that *match* the design, so they're
  left in.)
- **Steps 2–4 cards.** The Figma only details the open Cameras step, so the plan /
  sensor / accessory cards reuse the same data-driven `ProductCard` with sensible
  content; the review panel's pre-populated items match the design's seeded system.
- **Layout.** The desktop target is the two-column composition (builder + sticky
  review). The tall Figma frame shows the same content with the review stacked full
  width below — the responsive single-column layout (≤1024px) is exactly that.

## Notes / not finished

- No component-level (DOM) tests — only the pure pricing/selection logic is unit
  tested (Vitest). The components were verified by hand and with a scripted browser
  pass across the three breakpoints.
- The active variant chip resets to the first colour on reload (quantities persist
  fully); persisting the last-active chip would be a small addition.
- "Learn More" links are placeholders (`#`).
