# The ground that goes to what is chosen

Read before you change a list, a menu, tabs, a row of segments or anything with `ListHighlight` or `SelectionIndicator`.

## Both kinds

- The ground changes no weight, width or place of the letters it passes. Only the chosen one turns bold, at once and as a whole, when the ground lies under it (`plainUntilArrival`); the one left is plain from the press on, and without motion the chosen one is bold from the start, also in HTML from a server. The sheet says bold for the chosen item alone, an animation holds it back, and `ui-bold-room` keeps the room of the bold name.
- It has a layer of its own and is there from the first paint to the last, at rest as on its way, and it is only moved and faded: none is made, dropped, or shown by `display` or `visibility` when it goes or arrives, no item has a ground of its own beside it, there is no copy of the letters and no clip, for Safari on a phone may show nothing while it changes its layers.
- Its whole way is known when it starts and is an animation of its transform; its corners stay round. A press on the way goes on from its place and at its speed. In a window of another width it stands in its new place at once. No script per frame, no attribute toggled per frame.
- A word takes the ink of the ground as far as the ground lies under it, in the same frame (`--ground-cover` and `--ground-ink` in a row of segments, `--highlight-cover` in a list). In a row of segments either ink is lost on the other ground in the dark: so the page moves the thumb. Rows of a list are readable on both grounds: the browser alone moves the plates, so a busy page does not hold them up.

## In a list

- The ground is soft (`soft-ground`, `soft-plates`): a piece of dough that is drawn out, runs into itself and settles, up to 4 px wider than the rows, for which the list keeps room at its sides.
- Its force follows the distance (`forceOf`): a base for the next row, where it lies down softly and does not tremble (0.5 px past the row in front, 2 px in from behind, 1 px wider at each side), quickly more for the rows after it, and a limit far away (4, 10 and 4 px). Whatever speaks of force, how far it swings, bulges and is drawn out, its friction, how fast and how long it comes up, takes it from there and from no number of its own, and nothing jumps where the short way begins.
- As far as the next row but one it goes the whole way. From further away it sinks where it is, on one of three spare plates, and comes up again close to its row, so it crosses no rows that have nothing to do with it. It lies down over the ground under the pointer, which takes on its colour.
- When the pointer has left a list, the ground under it fades where it is seen, also in the middle of a slide, and goes nowhere. Only on the chosen row does it wait for the chosen ground. Back in the list while it is still seen, it goes on from its place, however far the row is.
- The ground of a row stands equally far from both edges, also when the list scrolls: the bar lies over the room at the end of the rows.

## Between neighbours

- No ground goes out. Where the rows of a list or the items of a track have grounds of their own they take `ui-neighbour`: each takes in the gap to the one before it (`--neighbour-block`, `--neighbour-inline`), with the focus ring as without, and the next one comes up faster than the one left fades.
- A row that a part highlights for pointer and arrow keys alike has its ground from `data-highlighted` alone, never from `:hover` as well, or two rows have one. A chosen row keeps its colour under the pointer and takes a deeper step of it.

## In a row of segments

- The ground (`SlidingGround`) is one element that slides the whole way.
- A row measures its names alone and settles in one pass: the track says how wide it would like to be by `--segments-wish`, and what the items get counts for nothing in it. Its items are all as wide as the widest name, or with `widths="own"` each as wide as its own, for names of clearly unequal length; what is left over then goes evenly to all, so the room beside the letters stays equal.
- What the row lacks comes evenly from the padding, down to 8 px, then from the gap at the mark, down to 4 px; only then it scrolls, and its edge cuts an item in the first half, never by a few pixels.
- Its letters always lie in layers of their own above the thumb, the only ones a control has at rest, for else Safari paints them into the row that scrolls, below the thumb; the fades lie outside what scrolls.
- With `shorten="auto"` the track takes the room there is in every frame, also while names are on their way, and needs nothing from the page in a flexible row. The names go short all together or not at all, for an icon between two names says nothing about its item. An example shows this by content that comes in beside it.
- A row whose names go short (`shorten`) moves everything along one share of one curve: widths, letters, icons and the ground, worked out once for each change in `segment-movement.ts` and never read in a frame. Which names are in full is decided in `segment-forms.ts` alone. The item under a resting pointer only grows, at both ends: what stands at either side of it takes no more room than before, the row does not become shorter, and it gets what the others leave. So a press moves nothing but the ground, and the item chosen before goes short when the pointer goes on.
