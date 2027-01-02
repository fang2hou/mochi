# Corners, insets and surfaces

Read before you draw a box: a control, a card, a popup, a field with something in it. `check:site` measures corners inside each other, controls without corners and what covers a line.

## Corners

- `corner-shape: squircle` with the radius times `--squircle-extent`, never times a number of its own: a browser without squircles gets a smaller extent, or every button would be a pill there.
- A button's radius follows its height only: 32 to 36 px → 10, 28 → 8, smaller → 6. Never pills. Only thin bars (meter, progress, slider track, scrollbar, drawer handle) have round ends, `--radius-bar`.
- What is pressed names its own radius and never inherits it, for a part laid in between has none. An expanding part keeps its radius through the animation. A drawn card, such as `CardFace`, has one in proportion to its width (`--face-radius`).
- Two corners, one inside the other, are parallel when the outer radius is the inner one, as it is drawn, plus the distance times `--squircle-offset`. As it is drawn: no corner is rounder than half the height of its box. So a box of several rows with controls in its corner, such as a field of chips, takes the corner of its first row (`--holder-corner` with the height of one row). A container 4 px around buttons takes `--radius-button-group`.
- A card as high as its content with a button in its corner says `--enclosed-inset`, pads itself by it on every side and takes `ui-encloses` with `--enclosing-radius`; a button as wide as the card is then as far from its side as from its edge.

## Blocks

- Blocks on the same ground, beside or below each other, have the same corner and the same inset of their words: on the open page 16 (`--radius-card`) and 20 px, inside another block 12 (`--radius-inside`) and 16 px. The corner is a detail at the edge, and long straight sides carry the shape: it does not grow with the block. Only a frame around something is rounder, by its padding.
- `--radius-section`, `--radius-dialog` and `--radius-sheet` follow `--radius-card`, so one value changes cards of every size, dialogs, drawers, toasts and preview cards; a menu or a list of options is parallel to its rows and keeps `--radius-control`.
- A part that can stand there reads `var(--block-radius, var(--surface-radius-card))` and `var(--block-inset, var(--space-10))`. One that holds blocks sets both for what is in it, on its children and not on itself.
- A low block draws as much of the corner as its height allows, and one that may have a single line, such as a message of the user or an `Attachment`, takes no more than `--surface-radius-low`, or it would be a pill in a browser without squircles. The bubble of a message is a line of talk and has 14 px. A `StatTile` takes the inset as far as its figure keeps 184 px, and less where it is narrower, for no figure breaks for it.
- What is chosen as a whole, such as a card of an option or a way to pay, is a control: `--radius-control` on the open page, and in a block the corner of what is inside, as a large or growing field has, `var(--block-radius, var(--surface-radius-control))`. So a notice, a field and an option in one card are equally round. An `AgentField` that opens keeps the corners of its row.

## A control inside another

- It keeps at least `--control-inset` to the edge around it, the same above, below and at the end, and the same room to its neighbour (`--control-gap`). `--group-gap` is for neighbours without a shared ground.
- The outer one takes `ui-holder` and makes the inset a transparent border, the inner one takes `--inner-radius`. A holder sets its own `--holder-inset`, for one around it may have set another. A field gives its buttons their size, and `fieldIconSize` their icon.
- Lines are borders, never a box 1 px high, so they and the insets fall on whole device pixels at every zoom.

| Around it                 | Height | Inset | Control in it | Icon |
| ------------------------- | ------ | ----- | ------------- | ---- |
| Field `large`             | 40     | 6     | 28            | 16   |
| Field `regular`           | 36     | 5     | 26            | 16   |
| Field `small`             | 32     | 4     | 24            | 14   |
| Field `compact`           | 28     | 4     | 20            | 12   |
| Field of chips            | 40     | 6     | 28            |      |
| Chip with a remove button | 28     | 4     | 20            | 12   |
| Segments `large`          | 40     | 4     | 32            | 16   |
| Segments `regular`        | 36     | 4     | 28            | 16   |
| Segments `compact`        | 32     | 4     | 24            | 14   |
| Toolbar                   | 40     | 4     | 32            | 16   |
| Row `regular`             | 56     | 14    | 28            | 16   |
| Row `compact`             | 40     | 6     | 28            | 16   |
| Attachment `regular`      | 56     | 14    | 28            | 16   |
| Attachment `compact`      | 40     | 6     | 28            | 16   |
| Queued message            | 40     | 6     | 28            | 16   |
| Composer                  |        | 8     | 32            | 16   |
| Switch `regular`, thumb   | 24     | 2     | 20            |      |
| Switch `small`, thumb     | 20     | 2     | 16            |      |

## Surfaces

- Nothing inside a surface covers its line: it takes `ui-lined`, which lays the line over its content (`--line-color`, `--line-width`), or a real border where it scrolls itself, and it says its ground in `--surface-color`, the colour the fades take. Only a tooltip passes over the line, so nothing between the two keeps its layers to itself at rest (`isolation`, `opacity`, `will-change`).
- A dialog has five sizes (`--width-dialog-…`, and `full`), and padding, gaps and measure follow the size; the close button takes the radius of the surface less the padding. From `large` on it is the whole screen on a phone, square and without a line. Backdrops are frosted page colour.
- Hover and selected backgrounds keep a gap from edges, dividers and each other.
- A focus ring is whole and lies on no edge: what scrolls or clips leaves it 4 px of room, and a control closer than that to the edge around it draws the ring at its own edge (`check:site` looks at it on a desk, `mise run rings` on a phone as well).
- A drawn body has no corner: its outline is one curve of `soft-shape`, whose curvature goes on all around, and never a `border-radius` of different ellipses. What follows the body, light, shade and halo, is made from the same curve and changes its colour in place, not under a second body; light that only one colour has fades in over it.
