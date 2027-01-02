# Motion and press

Read before anything moves, fades, opens or answers a press. The grounds that slide in lists and rows of segments are in [selection](selection.md).

## In general

- Everything fades or moves: hover, press, menus and popovers from the trigger side, opening and closing; a selection slides. `prefers-reduced-motion` is respected.
- What fades has a height, if only of 1px: Safari paints no fade of a box without one, and it goes in a single frame at the end. What lies on a sheet stays above it until it is gone, and not until it begins to close.
- What appears stands finished: a part that measures itself has its first state before the first paint and without motion, also after it was hidden or its font has come, and moves only when something changes afterwards.
- Content exchanged in one place fades over through `ContentTransition` (`TabsPanel` has it), never from one frame to the next. What takes time is `loading` there with a `skeleton` in its shape; no `fallback={null}`, no lone spinner for a page. No place is empty on the way: old and new overlap and add up to a whole.
- A word, a figure, a title or a command that changes is one lasting `TextMorph` (with `variants` at a fixed width), not two texts in a `ContentTransition`. It holds the whole words and the digits both texts have, and nothing between two texts with little in common.
- Letters that come and go do so straight up or down where they are seen, wherever the text is aligned. In a text that keeps its width all of them do (`inPlace`), for nothing beside it makes room and a slide along the line would have no cause.
- What moves because of a choice elsewhere keeps its `id`, goes to its new place and is on gold for a moment, all of it in one movement with the sum.
- A bar that shows how far one has read is a straight function of the distance scrolled (`fillRef` of `Progress` with `useReadingBar`): no spring, no steps and no way of its own. A bar of work that goes on keeps its movement.

## Without end

What moves without end costs a frame for every frame of the screen, so it has three duties.

- It moves by `transform`, `translate`, `rotate`, `scale` or `opacity` alone; an `svg` and what is in it only by `transform`, and best in a box that is moved instead. What cannot be moved is drawn once as a film of its pictures, as the dough of `Spinner` is (`spinner-film.ts`). Only the light over words (`ShimmerText`) is still painted in every frame; it is white: dark letters brighten, light ones rest dimmer and reach white.
- It rests out of view: its sheet has `import "./rest-unseen"` beside it, a script per frame goes through `everyFrame` and a clock through `whilePageSeen`.
- It is nowhere in the page before somebody can see it.

Many pieces out of step with each other, such as the lines of a wave, are started by a script (`animate`) and not by a sheet: at the end of each round of a rule the browser wakes the page, and with fifty lines that is every frame.

## Opening

- A popup moves along one axis, away from its trigger, and is never scaled (`ui-pop`), so its width and its text stand still. A dialog travels the same pixels at every width, never the same share.
- A box that opens grows itself, at a constant radius, from twice that radius on, and one that is lower when open fades in at its full height; only the item of an accordion, whose closed row is lower, has a corner that grows with it. No plain panel clips a rounded box.
- Its upper edge and its heading stand still, and what is added stands where it will be from the first frame, uncovered by the edge: no text lies in a box that Motion scales (`layout`).

## Press

- A pressed control shrinks as one body, plate, line, icon and letters, by about 3 px whatever its size, and springs back. The one rule is `ui-press`: a control takes `pressClass` from `./press`, writes no `scale` on `:active` and no `transition` of its own, and names what else it changes in `--press-also`. What can be pressed and does not give way takes `ui-touch`.
- The browser moves a picture of the control, so its layer stays while it is held and none is left at rest. The focus ring, the tooltip, the neighbours and what the control has opened stand still. Under reduced motion only the shade changes.
- A tap of a touchpad is over before the first frame: `press.ts` keeps `data-held` on the control until 60 ms of painted frames have shown it, also when the click has disabled it, and never holds up the click.
- With `pointer: coarse` a control answers in an invisible area around it, 44 px high and wide where there is room: `--touch-block` and `--touch-inline` are its insets. Neighbours in one track or list share the gap by halves, and no area lies over a neighbour.
- What is pressed is painted before the work it sets off (`afterPaint` in the preview), and a large page follows as a transition of React.

## Options, boxes and switches

- An option is pressed as a whole: its label takes `pressWholeClass`, and `press.ts` marks label and control with `data-held`, by mouse, finger and space bar alike; one that is disabled or read only is never marked.
- Hover lays one quiet ground under it (`--color-choice-hover`), a press gives all of that ground the deeper tone at once (`--color-choice-pressed`), quick on the way down and softer on the way back: nothing spreads from the pointer or the circle. The box, circle or switch is squeezed and springs back (`--spring-lively`). A card gives way instead, keeps its ground under a press, shows hover in its line and turns gold by a crossfade.
- That ground stands up to 7 px outside the option, so the control keeps its line with the heading, and options in a group stand 8 px apart, 16 px side by side. Around a switch it is 5 px higher and lower than the switch, so such options stand at least 14 px apart. What cuts off its content at the edge gives it room in `form-control-label.css`.
- The end of a track is a wall for the piece that moves in it, for a white piece on a white page has no edge but the strip of track around it. Its end in front gives by 0.5 px at most, the one behind runs on, and the swing becomes a squeeze (`switch.css`): at least 1.5 px of track are seen on every side in every frame.

## Done

- A confirming press ends in a drawn check and one glow from the edge (`successGlow`), on the user's own action only. The light is a shadow of the control, on its layer: what covers or scrolls away the control does the same to its light. Where a box around it clips or a neighbour lies near, an element at the end of the page carries the light instead; at the end of a scrolling box or of the window, and beside what lies over the control, it runs out softly and never stops at a line. No part does anything for it.
- A `CodeInput` whose code was right turns its boxes over from left to right, and their backs become one surface of the same size with a drawn check and its word, in less than 900 ms. The corners that face each other are straight before two backs touch, so the joint is one line in every frame. Each face turns by itself, without `preserve-3d`, and the two change places on the edge by `visibility`: `backface-visibility` alone fails in Safari. A changed code turns them back.
- Its ring goes to the box under the pointer when that is pressed, never by the caret the browser sets. A code from an authenticator (`source`) may be in a password manager: the field has a name that stays, and it ends 54 px behind the last box (`--code-sign-room`), so their sign lies on no digit. With `pasteButton` no manager offers itself, and a button of ours stands in that place.
