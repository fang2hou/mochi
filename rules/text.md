# Type and text

Read before you change a font, a size, how text breaks or what can be marked.

## Fonts

- Latin letters and digits are Outfit in every language, beside M PLUS 1p, IBM Plex Sans SC or TC, or LINE Seed KR for the script. The stem of an l at 14 px is 1.30, 1.53 and 2.07 px at 400, 500 and 700 in Outfit and Plex, and 1.08, 1.48 and 1.92 px in M PLUS 1p, whose official weights stay as they are. LINE Seed KR has regular and bold alone, 1.17 and 1.89 px: 500 is regular there, so that what is chosen, at 700, stands out.
- Capitals are 0.73 em high and every font has the same line, so no language is larger or higher than another, and only Japanese at 400 and Korean at 400 and 500 are clearly lighter. Digits are of equal width by themselves. Code stays in the monospace font of the system.
- What Chinese and Japanese write as wide as an ideograph (“ ” ‘ ’ — … ·) comes from their own font, and from `Outfit Punctuation` only where `--font-body-latin` holds. The gap between digits or Latin letters and Chinese or Japanese comes from the browser (`text-autospace`; not in code), and nobody types a space for it beside a digit in Japanese.
- The sheets and files of the fonts are never edited by hand: [tooling](tooling.md).

## Sizes

- A role has one size, line and weight on every page: page title `page`/32, section and example title `title`/28, heading in a section `heading`/24, body `body`/22, note `note`/20, small note and label `label`/18 (a label 700), code `label`/20, the name of a file or prop beside a name `tiny`. What is read is 400, what one chooses by 500, titles, labels and what is chosen 700.
- The sizes grow under a finger by one ratio, 16 to 14, each to the nearest half or quarter of a pixel, and so do their lines (`--leading-…`). A text that may wrap takes both tokens, a control of a fixed height keeps its line.
- A tap never zooms the page, two fingers always can: every field a finger types in has letters of 16 px or more, and what stands in the place of a field or measures it takes `ui-typed`. What is read, chosen and written side by side has `--text-body` and so one size on either pointer. Nothing makes a page wider than the screen.

## Lines

- Text that is read as a sentence, such as a notice, a message, a description or a note, fills each line to the edge: in Chinese and Japanese a line breaks between any two letters, with the rules for marks and small kana (`line-break: strict`), Latin words and numbers stay whole, and Korean breaks at its spaces. The base sets it, no part does. No sheet says `text-wrap: pretty`, for Safari shortens every line for it, so a last line of one letter is accepted.
- The one exception is a sentence that is centred, as in an empty state, a notice in the middle of a table or a chart, or the lead of a page: its lines are of similar length (`text-wrap-style: var(--centered-wrap)`), so that no letter stands alone in the middle. It still breaks between any two letters. The same part aligned to the left sets `auto` and fills its lines. Chrome shares out six lines at most and Firefox ten; a longer text fills its lines.
- An error under a field is one short line that says what is wrong; what to do next stands on the button beside it.
- A title, a label and a button break between phrases (`word-break: var(--title-break)`), and a short title shares out its lines (`text-wrap-style: var(--title-wrap)`); `h1` to `h3` have both. In Japanese that is so where the browser knows the phrases, and in the narrow place of a card always. In the preview a short title whose breaks matter goes through `JointedText`, which knows them in every browser.
- Where a sign stands before a text, every further line begins under the first letter and never under the sign. The text below a title is one of its own and begins at the edge.
- A part that shows an address draws it through `wholeNumbers`, so that 1-2-3 and a postal code stay on one line.
- A field, and what stands in its place, breaks at the end of the line and nowhere before. A field that grows is as high as its text and as its placeholder, at every width and in every browser (`ui-textarea__measure`); a placeholder is one line on a phone of 320 px.
- Running text from plain elements has one sheet, `prose.css`, for an article as for an answer in a chat (`size="compact"`): `message` brings no rule of its own for a paragraph or a list. Line height and measure follow the script, and what is stressed gets dots in Chinese, Japanese and Korean, which have no italics.
- No letter is ever transparent or painted through a gradient.

## Interface or content

Every text is one of the two, and the part decides which. What one presses is interface, with everything in it, and so are the names that lead: nobody can mark them. All else is content and can always be marked.

- `base.css` does it for buttons, labels and pressed links, `ui-chrome` for the rest: a heading of a group, or the whole of a shell such as a sidebar or a menu, in which `ui-content` gives it back. `ui-word` is for a badge or a key cap: interface alone, a word where it stands in a sentence, a cell or a message. A drawing somebody may press takes `ui-chrome`.
- Four things are pressed and still content: a field, a link in running text, a sentence with a source, and the title of a page that is edited in place (`useMarking` tells a drag over it from a press).
- Quick presses never mark a text: `press.ts` keeps every press of a row after the first from selecting when the row began on interface or on words that are a button or a link, also where the control has moved away or is disabled by then.
- A selection we paint ourselves, with the round corners a native one cannot have, comes from `selection-drawing.ts`, for a field as for a text (`useRoundSelection`), and follows `selectionchange` in the frame it changes, never the `select` event.

| Borderline                                     | It is     | Because                                                                         |
| ---------------------------------------------- | --------- | ------------------------------------------------------------------------------- |
| Title of a dialog, card, page or empty state   | Content   | It says something about this one thing, and one quotes it to ask for help       |
| Name in `DescriptionList`, `StatTile`, `Meter` | Content   | A figure copied without its name says nothing                                   |
| Column head of a table                         | Interface | It leads; in a message the table is what was written, and its heads go along    |
| Head of a row, caption, foot of a table        | Content   | They are data                                                                   |
| Badge, key cap or chip in a cell or sentence   | Content   | The copied row or sentence would lack a word                                    |
| Row, run or file that opens when pressed       | Interface | It is pressed as a whole; the same line without a press is content              |
| Description of an option                       | Interface | It lies in what one presses; the question, its note and the summary are content |
| Number of a source in a message                | Interface | It is a button, and a copied sentence should not end in a stray 1               |
| `Marker`                                       | Content   | It records what happened; with `line` it is a separator and interface           |
| `ShimmerText`, `Thinking`                      | Interface | They say that work goes on; once `active` is over, the words are content        |
| Date in `DateLabel`                            | As around | It is a value in a text and a separator in a chat                               |
| Value of a slider, unit in a field             | Interface | They are the reading of a control                                               |
| Text of a toast                                | Content   | Errors arrive there; a mouse marks it, a finger still pushes the toast away     |
| Name of a file in a `CodeBlock`, `Attachment`  | Content   | One looks for the file by it                                                    |
