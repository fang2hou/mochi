# Colours, themes and marks of brands

Read before you touch a colour, a token of `tokens.css`, a theme, a chart or a logo. `tooling/token-contrast.test.ts` measures every pair, 4.5 for letters and 3 for edges, without a theme and in every preset; a new pair goes in there. `check:design` finds a colour written by hand.

## Colours

- A colour token holds both sides, `light-dark(…, …)`, and stands on `:root, .dark, .light`. A role that is one colour in the light but parts from it in the dark is a token of its own.
- Emphasis is ink, not hue. Gold is a light ground only.
- Letters on a ground take its `--color-on-…`, never the colour of another ground. Small gold (`accent-fill`, `accent-chip`) shines with dark letters, wide gold (`accent-tint`) is deep in the dark with light ones, and controls on it stay in its family (`ui-gold-ground`). Selected text is ink on gold everywhere.
- No role is told apart by its hue alone. `--color-danger-solid` is the fill of what deletes: danger as a rule, deeper where the main colour is like it, also for eyes that do not tell red from green. `--color-day-off` is a weekend or holiday: danger as a rule, quieter where a theme is red. Information has no colour of its own, it is ink.
- A role has its letters (`--color-danger`), its sign (`-sign`), its line and its pale grounds. `--color-warning-deep` and `--color-danger-deep` are the grounds of a strong notice and a strong alert dialog (`strong-ground.css`), whose letters are those of the dark side.
- The line of a card or a panel on paper is neutral. Only a warning, a failure or an error tints it, a `Surface` with a tone has the line of its own family, and what is chosen takes `--color-accent-ink`. Several answers of equal right are a choice and not a warning.
- The shade of a control goes one way from rest over hover to pressed, darker in the light and, unless it lies on gold, lighter in the dark, and the same way back. `--press-ink` belongs to the tone; only `--press-shade` grows.
- The sign of what AI wrote stays in the quiet blue of `--color-ai`.

## Themes

- A theme changes values, never names, and a project without one looks as before: ink and gold are `tokens.css` itself, and `theme-ink` repeats them beside other themes. It holds for the page, or by its class `ui-theme-<name>` for an element; `data-theme` is not used, for other libraries say light and dark by it.
- `theme-<name>.css` is written by `mise run themes`, which a change in `tokens.css` asks for. `skill/scripts/theme-colours.ts` is the one calculation, for the sheets, the maker on the tokens page and `skill/scripts/theme.ts`; `tooling/theme-presets.ts` has the decisions of each preset and, under `hand`, what the eye has corrected.
- Every token follows its family (`familyOf`): a new one gets its place there, and a pair that must be readable goes into `letters` or `edges`. What a theme needs beside a certain kind of colour is a rule in `theme-colours.ts`, so that a theme somebody makes has it too, and not a correction of one preset.
- The dark value of a role, its sign, its line and of a main colour with a hue comes from the light one by `darkOf` in `skill/scripts/dark-side.ts`; nobody tunes one by hand. The hue stays, the lightness goes as far as it has to and no further, and orange, gold and green keep a least lightness, or they turn brown and dull. What can be told apart in the light can be told apart in the dark.

## Charts

- `--color-series-1` to `-5` are the series, in this order. `seriesOf` works them out for every theme so that any two stay apart also for eyes that do not tell red from green.
- No series is told by its colour alone: a bar or a slice has a grain, a line its own mark. A sixth series is a sign that the small ones belong together.
- Values go from where they are to the new ones, and what is added grows from its neighbours; a chart is never drawn anew from nothing.

## The colour of a maker

- It shows on the chosen item alone and comes with its ground (`iconColor`, `color` of `Icon`). The part says `--tint-ground` and `--tint-share`; `icon.css` keeps 3 to 1 against that ground by itself, so nobody corrects a colour by hand. Never for decoration, and never the only sign of a choice.
- A maker's mark has the maker's official colour, a list of stops where that is a gradient, which is weighed as a whole and keeps its steps. An agent or a tool without a mark has the colours of the theme (`"theme"`: the highlight and its deep tone, worked out from `--color-accent-fill`). At rest all marks of a row are in the same quiet ink.

## Marks of brands

- They stand in `payment-marks.tsx`, by country in `payment-marks-japan`, `-china` and `-us`, and those of the points in `point-marks.tsx`, one export for each, so that a page carries only those it names.
- Their outlines are the brands' own, curve for curve: never drawn anew, simplified or straightened. Ours are the size, the room and the version in one colour. No plate lies under a mark.
- In one colour, areas that touch or overlap keep apart by depth, 1, 0.72 and 0.46 of the same ink after the lightness of their colours, and never by a gap cut into them. An area that touches no other is 1, but one that is grey in colour too is 0.72, and letters in a field are open.
- On a dark ground a colour stays that colour: `darkOf` keeps its hue, lifts it only to 3.3 to 1 against the page and never gives it more chroma than it had, or it would glare. What is black or grey turns round and keeps its rank, 12 to 1 at most. A deep field under a bright sign, as in V Point, is lifted less. A field with letters stays as it is. What a brand has for dark grounds itself goes first (Visa white, the pink badge of Klarna, the circles of Mastercard); `tooling/mark-colours.test.ts` names these.
- They are quiet in one colour until they are chosen or under the pointer (`--mark-color`), and the colours come in over the same outline, so nothing moves.
- Source and version of each stand in `THIRD_PARTY_NOTICES.md`; no text says that anybody permitted them. A page that shows them says so at its end: `<Examples showsMarks>`.
