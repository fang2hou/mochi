# Scrolling, sidebars and panels

Read before you change what scrolls, what stays in view, or what is drawn wider and narrower by hand.

## Scrolling

- Never the browser scrollbar (`ScrollArea`). A box in the page hands a finished scroll on to the page at both ends and may keep only the sideways one; only a layer that covers the page (dialog, drawer, popover, menu, option list, preview card) keeps it.
- The fades exist from the first frame. One with nothing behind it has no layer: a box that clips would get one from it, and Safari would then lose the words of a field in that box as soon as something moves elsewhere.
- A fade follows the distance, never a switch: as much of it shows as there is content hidden behind it, along `fadeShown` in `scroll-fade.ts`, nothing at the end and all of it after 1.2 times its own height, 40 px at least, so a first row scrolled by 8 px stays clear. A short transition only rounds off a leap, and what appears anew has none. `data-more-above` and the like say that there is more and paint nothing. A row of segments has the same curve on a timeline of its scrolling; in a `Carousel` it follows how far the edge cuts an item (`cutsOf`), for one that rests at the edge is whole.
- A viewport that reaches out of its area says so by `--scroll-reach-block` and `--scroll-reach-inline`, from which the fades take their place too.
- A round box that a `ScrollArea` fills clips it (`overflow: clip`), so neither a fade nor a word stands outside its corners; `Surface` and `Card` do so for one directly in them.
- What acts on a text or a list that scrolls floats over it as the `foot` of its `ScrollArea`, an `ActionBar` or a `ChangeBar`, and never stands in a strip of its own below a line. It is centred on the column it belongs to and no wider, 16 px from the lower edge, in one line with what floats beside it, such as the field of a conversation. What comes and goes in it keeps its place and height; once there is nothing left to do it goes, and the content takes the room back.
- On a phone what is needed again and again stands in the lower half at the right, 44 px high and wide, and what is needed once stands behind a sign, from which the bar opens in its place.
- `wheelSideways` lets an ordinary wheel move a strip that only goes sideways (`sideways-wheel.ts`). It is on where the strip is what one wants to move: a carousel, tabs, segments, chips, cards. It is off for wide content one reads past, such as code and tables. A movement that began in the page stays with the page, and so does the next one at either end.
- What stays in view by `position: sticky` stands at `var(--sticky-top, 0px)`: a page with a bar of its own sets it around its content to where the bar and the fade under it end, and every box that scrolls sets it back to `0px`.

## Panels

- A line between two panels is a `PanelResizeHandle`: it follows the hand in the same frame and without React, gives by a few pixels past a limit (`give`) and springs back, and changes only the two panels at it. The arithmetic is in `panel-sizes.ts`, and the size one wished for is kept apart from the one there is room for. A panel that folds stops at its least size first: the hand folds it halfway to the folded size, a key with the next press and never by being held.
- A box that one draws to see how its content adapts is a `ResizableFrame`, never `resize` of the browser. Its handle stands outside the box, in the middle of the edge or parallel to the corner, in room the frame keeps for it, and follows the hand also where the frame stands in the middle and grows at both ends (`lineHand`, `followPointer`). The hint by movement comes once in a visit.
- A panel that folds to a rail changes its form by `data-collapsed` and `--panel-short` alone: the marks stand still, for the rail is exactly as wide as a mark with its room on both sides, the ground of a row ends with the panel, and what is beside the mark keeps its width, fades and is covered by the edge. No row changes its height, and nothing is squeezed or set anew.

## The sidebar

- A hidden sidebar comes in over the page and never moves it. When it comes and goes is decided in `sidebar-peek.ts` alone; an app gives `SidebarProvider` `collapsible`, `resizable` and a `storageKey` and writes no listener of its own. Without the first two `Sidebar` is a plain `nav`.
- A long page is not laid out in every frame while the sidebar beside it moves. `SidebarInset` lays it out once, as wide as it is without the sidebar, and only its box and its offset move, which `sidebar-inset.ts` alone decides; `[data-moving]` is there for as long. Each piece goes the way between its two places, which are measured in both layouts (`piecesOf`): a column in the middle, a title at the start, buttons at the end; what is drawn by a script and has `data-own-way` is left out. What is painted from the far edge of the page hears `pageMoves` and goes to its new place by that animation.
- While the line is drawn the page does follow in every frame, so what stands on it answers a new size through `watchSize` in `together.ts` and never through a `ResizeObserver` of its own that reads after it has written: a step reads or writes, and all parts take the same step before the next one.
- No new container query stands on a box that holds a whole page (`ui-page` still has one), for Safari works out the styles of everything in it anew with every width; `useRoom` in the preview says `data-below` instead.
