# GoalForge — design system

**Genre:** an instrument ledger for a glassworks forge. The UI reads as a working
assay sheet — engraved hairlines, datum rules, and frosted kiln-glass — not a
dashboard. Content sits on open fields separated by rules; glass panels are
reserved for floating chrome (rail, dock, modal, the kiln porthole).

## Macrostructure per page type

- **Floor (`/`)** — masthead strip → oversized hero type overlapping the glass
  kiln door → spec ledger band → bar-stock rows with margin notes. Asymmetric:
  the crucible bleeds under the headline, notes sit in the right margin.
- **Stock rack (`/goals`)** — search/filter instrument strip first (function
  before titling) → bar-stock rows → the idea bin as ruled strips, not cards.
- **Workpiece (`/goals/[id]`)** — spec sheet: datum-ruled header, temperature
  band, chart + ruled lists (strikes, workbench).
- **Heat log (`/timeline`)** — a single riveted spine; entries hang off it as
  bare entries, not cards.
- **Assay (`/insights`)** — opens with a verdict sentence (editorial), then a
  readings band and ruled lists.

## Colour

Ground `#f4f2ec` (warm paper), ink `#16130c`, smoke `#5f594c`, ash `#9b9482`.
Panels are white glass (`rgba(255,255,255,.5–.7)` + blur) — never opaque slabs.
Torch blue `#3a7de3` is the accent. Heat (`#d3ac4e` straw → `#f06423` ember →
`#ffedd6` whitehot) is **functional**: it encodes temperature/progress only.
Quench `#3d6cc4` marks cooled/completed states. The kiln interior is the single
dark element — a window you peer into.

## Accuracy

No fabricated precision: pace claims require ≥2 real strikes; the seed carries
one "opening reading" per goal. Tilde/math glyphs never render as minus signs.

## Type

- Display: **Changa** — weight contrast is the hierarchy (200 vs 800 in the same
  headline). Uppercase for hero display lines only; page titles may mix case.
- Body: **Public Sans** 15–17px, sentence case, `smoke` colour.
- Data: **Martian Mono** for every number, date, and datum — tabular-nums.
- Never italic on headings, figures, or the wordmark.

## Spacing

Sections separate by `.datum` rules (hairline + mono label + tail rule), not
equal whitespace alone. Field padding uses an 8px grid with deliberate
counterpoints: hero copy runs wider than data columns; margin notes sit at
~30% width offset right.

## Motion

Reveals = `stampIn` (rise + blur-to-sharp, staggered 60ms). Numbers count up on
entry. Hover on bar stock raises heat: edge glow deepens, warm wash sweeps the
row — no translate, no scale. Sparks fire on commit actions only.
`prefers-reduced-motion` disables all of it.

## CTA voice

Verbs from the craft: *forge*, *strike*, *quench*, *melt down*, *pull from the
fire*. Primary actions are ember-orange (`btn-heat`); glass (`btn-plate`) for
secondary; ghost for tertiary. No "Get started", no "Learn more".
