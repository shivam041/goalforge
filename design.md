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

Ground `#0a0d13` (iron), ink `#e8eaf0`, smoke `#8b94a7`, ash `#5b6474`.
Torch blue `#4f8ef7` is the accent. Heat (`#e8c56a` straw → `#ff7a29` ember →
`#ffe9c4` whitehot) is **functional**: it encodes temperature/progress only.
Quench `#4c7dd9` marks cooled/completed states.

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
