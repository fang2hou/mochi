# Rows, centring, icons and messages

Read before you lay out a row, a list, a card, a badge or a notice. `check:site` measures the ink of rows and marks, words over an edge and broken values. What it does not say is up to the eye: nothing is ever almost centred.

## The middle

- A row is laid out from the top left, clearly, or it is truly centred. Sign, words and control share one middle line, which is that of the ground one sees, painted, outlined or under the pointer, by the ink and to within 0.5 px, in every state: at rest, hovered, chosen, closed and open.
- A text that stands alone in a box, a tile or a button sits in the true middle of it. Top left is for boxes with several lines. Where boxes of equal height stand side by side and one holds a single text, that text is centred in both directions.
- A folded or empty second line takes no room, no gap and no share of a `min-height`, and when it opens the first line stays where it is.
- A mark and the lines beside it share one visual centre: from the top of the mark to the letters of the first line it is as far as from the letters of the last line to its bottom, however many lines there are. The lines take `ui-ink-box` around them, one element per line, and the row `align-items: center`; `--ink-over` and `--ink-under` say how far a script goes over the capitals and under the baseline. This is for what stands for the whole: an avatar, the mark of a preview card, the icon of a file, a row or an option, the number of a source. A switch, too, stands in the middle of its label and description.
- What belongs to the first line stays with it, centred on that line: the tick or radio before a choice, a bullet, the sign of a step of a run, the dot of an unread row, a small icon before running text that can wrap, such as that of a marker or of an agent before its reason (`ui-line-sign`), and the sign of a notice, a toast, an error banner or a note under a field.
- Where a single value, badge, tick or button stands at the end of a row depends on the text beside it. Beside running text, sentences that wrap, it stands on the first line, and the text below takes the whole width. Beside two or three short lines, a name and a fact or two, it stands in the middle of the row, and beside one line on its baseline. All rows of one list have one form. A tile with only one text shows no tick when it is chosen: ground and border say it.
- Text of different sizes in one line stands on one baseline, a figure with its unit as much as a label with its count: `align-items: baseline`, with the line height of the row. Only what is not text, an icon, a badge, an avatar or a control, is centred (`align-self: center`). Beside something higher, such as a badge, the texts take a box of their own (`ui-ink-box` around the line) and that box is centred, or they would hang from the top of the higher one.
- What belongs side by side stays in one row while all of it fits. Once it does not, the price, the total or the buttons go to a row of their own, or to the line of the name where the rows form a list, and never press what stands before them into more lines (`BookingCard`, `PriceOffers`). Buttons never stand between a title and the text it belongs to: from the head they go below the text as the last row, as wide as the card, and in the document as well (`CardActions`).
- Buttons at the foot of a narrow card, dialog, drawer or form fill the row (`ui-button-row`): equally wide while every name has its room, then as wide as the names need, then below each other, and no name is cut.

## Edges and gaps

- A card has one edge on each side. What has a frame or can get a ground, a box, a row, a notice, a button, has it exactly there, and nothing reaches out into the padding but a focus ring and the ground named next. What stands in such frames of one column has one inset, 12 px beside a compact attachment. Text without a ground stands on the edge itself.
- So does a control without a ground below a text, such as the heart under a comment: its sign or first letter stands on the edge of the text, and only its ground reaches out, never as far as the line of the box around it. It names how far by `--bare-room`, and `ui-under-words` around the row takes it for the one that begins it; in a bar nothing moves.
- What stands at the end of a frame is at least as far from its edge as the words at the start, measured from the ground one sees and for a button without a ground from its sign. Only a holder, such as a field or a composer, has its control at the same inset above, below and at the end.
- A smaller line under a large title, as in a card, a dialog or an empty state, stands about 13 to 16 px below it by the ink of Japanese, and the text that follows at least 1.65 times as far; in a small card, whose title is as large as its text, the lines stand together without a gap.
- A line between two sections of a box, head and body, body and total, ticket and stub, has `--section-air` on both sides, which is the padding of the box itself; measured to the lines of the text, so the gap of the column is taken off. A line between equal rows of a list or a table keeps the tight rhythm of the rows, as much above as below.
- A box that pads itself says its padding as `--section-air`, so what stands in it follows at every size. Where that makes a card too tall, its padding gets smaller on all sides and never at the line alone. A bar, such as the head of a code block or a page, is no section: it is even in itself.
- Neighbours of one group without a shared ground, such as chips, badges, names and plain buttons, stand `--group-gap` apart, two groups at least twice as far.
- Every clickable thing looks like a button. Buttons hug icon and label with equal side padding; buttons of one level are equally wide.
- What is pressed stays where it is and keeps its size, whatever the press shows elsewhere. A panel, a detail or an error never decides the width of the part around it (`contain: inline-size`), what comes beside a button stands out of the flow, and a row that scrolls leaves an item alone that can be read.
- No layout shift: a label that changes keeps its width (`TextMorph` with `variants`), and work and success show inside the button (`FeedbackButton`).

## Lists

- In a regular list without columns a name is never cut, for one knows the row by it, and the line below it only after three lines. A badge is the `status` of `ListText`, which goes below the words where both have no room side by side. The second line of a title with a sign or an icon hangs under its first word.
- A row of names that must not be cut, such as `navigation-menu`, folds by what fits and never by a width of the window. Its panel is one that goes on to the next name; in a `menubar` the next menu is there at once, without a movement.

- A person without a picture has a drawn mochi (`avatar-mochi.tsx`), beside their name as text and announced once. The tile with the short name is `variant="name"`, only for where no name stands near. The drawings tell nothing about a person, are put together from shared parts without an id, weigh evenly around the middle and are told apart at 20 px; neighbours in an example have different ones.

## Words in a box

- No word passes over the edge of the button, badge, chip, tile or field it stands in, whatever a project writes there. A label of one line ends in an ellipsis (`ui-shortened`; the words of `Button`, `Badge` and `Chip` have it), a value or a name breaks (`overflow-wrap: anywhere`), and no letter gets smaller for it.
- A date, an amount, a time or a quantity is one piece and never breaks (`white-space: nowrap`); the name beside it wraps. A long number stands in groups (`groupsOf`), which a margin sets apart, so it is copied without spaces; it breaks between groups alone.
- Values one chooses between stand below each other where they part in a digit, which is marked in all of them, and otherwise side by side where all have room.
- A box as wide as its words holds words, pictures and empty boxes alone in their line. With a filled inline box or a piece out of the flow in it, Safari before 27 leaves the gap between digits and ideographs out of its width, and the end of a date falls into a second line. What is out of the flow stands in `ui-beside-words`, and words beside a filled box take a box of their own.

## Icons and signs

- Icons are Lucide, matched by visual size through `Icon`. Outline is the rule, filled is for what is on (`ToggleIcon`) and for the sign of a state (`StateSign`), duotone from 20 px up for a large, quiet place; both come from `lucide-extended-react`, on which nothing in `registry/ui` depends.
- One sign has one meaning: `AgentIcon` for an agent and for what AI wrote, `SubagentIcon`, `ThinkingIcon`, `VoiceIcon`, `AgentFilledIcon` for an agent without a logo among logos, `Wrench` for a tool call, `Bookmark` for a checkpoint, `RotateCw` for trying again. No robot, brain or stars.
- No icon on a tinted tile. In a list of things, such as payments, trips or files, an icon beside two lines stands on a quiet neutral ground as high as they are (`sign` of `Icon`, `--size-sign`; `ui-holds-sign` around one from outside), in one column and size with the logos, pictures and avatars there, and once one row has two lines all icons of the list have it (`ui-even-signs` with `ui-sign-room`). At the head of a preview card an `Avatar` does it. In a menu or picker the icon is bare, 20 px beside two lines and in the middle of them; where all rows have one line it is small and bare.
- That ground answers to nothing by itself: no line, no hover and no press. It is a film of the warm neutral (`--color-sign-ground`) that lets the ground of the row through; a colour of a maker does not show on it, and only on what failed is it red.

## What says a state

- One family (`notice.css`, `state-sign`): `Notice`, `ErrorBanner` and the toast. The filled sign stands before the title, or before the text without one, whose further lines begin under its first letter; the text below a title begins at the edge of the box. The error under a field has its sign in the same way. `emphasis="quiet"`, one paper with one line, is the rule; `strong`, the title on a ground as deep as the message matters and the text on a sheet, is for the one message on a page that must not be missed.
- The buttons stand in the middle of the text whose ground they share and go below it where a narrow notice has no room; the one that closes stays with the title. No coloured bar, no tinted ground under running text, and no letters in the colour of a state but in the error of a field.
- A badge says a state, on a quiet neutral ground with a point in the colour of its tone, which an icon may replace; a number has none (`leading={null}`). It never stands in one line with thin facts to name a kind.
- In a preview card the mark tells the kind and `PreviewCardMeta` holds the facts in one weight: `PreviewCardHeader`, `PreviewCardText` and `DescriptionList` bring the distances, so no card lays itself out by hand.
