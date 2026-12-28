# The design kit

`mise run design-kit` builds `design/mochi.figcraft` from nothing: the variables from the tokens, the styles from the type scale and the shadows, the icons, and each part from the part itself as it runs in Chrome. Nobody edits the file by hand, for the next build writes it anew. The same source gives the same bytes. It needs `figcraft-cli` 0.20, Google Chrome and the font Outfit from Google Fonts in the system.

## Add a part

1. Write `parts/<name>.tsx`, named like its file in `registry/ui`. That one file is the whole of it: the page, the group, the title and the purpose come from `registry.json`, so two people add two parts without meeting.
2. Look at a draft: `mise run design-kit <name>` builds the part and what it holds into `node_modules/.cache/design-kit/<name>.figcraft`, in a few seconds.
3. `mise run design-kit:check <name>` lays every variant over the real part. Mend the description until it is quiet, and look at `check-<Component>.png` in the same folder: the part, the component, and what differs in red.
4. Commit `parts/<name>.tsx` alone. The file for designers is built once, when several parts are merged (`mise run design-kit`), and committed by itself; nothing in a push compares the two. After a merge do not mend a conflict in `design/mochi.figcraft`; build it again.

An icon or a part named in the description is found from there, and a part that waits for another one nobody has described yet is drawn in place until it is there.

A description says what cannot be read from the page:

| Field               | What it says                                                                                                                                         |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `component`, `root` | The name in the code, and the element that is the component                                                                                          |
| `variants`, `omit`  | The props of the code with their values, the default first, and `state`. Combinations that do not exist are left out                                 |
| `render`            | The part with everything it can show; what a property hides is hidden later. A popup takes `cell` as its container                                   |
| `layers`            | By selector: `text`, `shown`, `swap` and `slot` name the property of a layer. `name`, `width`, `height`, `skip` and the others correct what was read |
| `target`, `marks`   | Where a state is applied, and the attributes a library sets by itself, such as `data-popup-open`                                                     |
| `recognise`         | The variant of this part inside another one, where no class such as `ui-button--primary` says it                                                     |
| `sheet`             | Styles for the stage alone, such as those that keep a popup in its cell                                                                              |
| `page`              | The page of the site, for a file that has none of its own (`form-control-label` is on `radio-group`)                                                 |
| `takesInk`          | A drawing that takes the colour of the words around it, such as a spinner, also as an instance                                                       |
| `restsAfter`        | How many milliseconds it moves by a script before it can be read                                                                                     |
| `code`              | What a developer writes for it, which the program shows beside the component                                                                         |

`parts/button.tsx` is the model for a part alone, `parts/dialog.tsx` for one that holds others, `parts/select.tsx` for one that opens. A part inside another one becomes an instance as soon as both have a description; until then its layers are drawn in place.

### Keep it small

- A variant is a prop of the code whose values look different, or a state. What only comes and goes is `shown`, what is another word is `text`, what a project puts in is `slot`. None of these is a variant.
- States for the plain size, and the other sizes at rest: `omit` says so. Past about sixty variants look for one that is a property.
- Samples are short words of office life, with no names of companies that exist.
- The root of a list, a menu or a card is a slot with real instances in it.

### Usual faults

| What the check or the eye says                       | Why, and the cure                                                                                                                                  |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| "The gaps in … differ"                               | Children of one row have margins of their own. Name those that belong together in `column`                                                         |
| Two properties have one name                         | A layer has `text` and another has the same `shown`. Call the second "show …"                                                                      |
| An instance shows the wrong variant                  | No class, `data-checked`, `data-disabled` or `data-invalid` tells it: write `recognise`                                                            |
| An instance looks unlike its place                   | The part around it restyles it, smaller or in another colour. `inPlace: true` draws it there                                                       |
| A name is as wide as its words and pushes            | It is cut with an ellipsis on the page: `width: "fill"`, and a fixed width for what stands beside it                                               |
| A popup is missing or far away                       | Render it `open`, with `cell` as its container; the stage puts what is positioned into the cell                                                    |
| A chart or a picture made of several `svg` is pieces | `drawing: true` on the element around them makes one drawing, cut at its edge                                                                      |
| The numbers are quiet and the picture is wrong       | A small sign is lost in a wide part: a turned arrow, a word that is not there. Look at `check-<Component>.png` each time, corners and middle first |

## How it reads a part

- Every colour token gets a colour of its own for a moment and every length a tenth of a thousandth of a pixel, so what the browser works out says which token it came from. Colours are read on both sides like this, and as they are in every look: the five themes, one's own and its three examples, light and dark.
- One token on both sides is bound as it is. A token with some transparency is `shade/<token>/<percent>`. What is mixed, or another token on each side, is a variable of the part, such as `Switch/ground/hover`, with a value for every theme.
- A length that is no token is in the collection `Parts`, under the name of the part.
- Rows that break, the lines of a grid and the cells of a table become rows of the auto layout; the widest column takes the room and the others are as wide as they are. Loose words beside an element, a point or a line from `::before`, a border on one side and a ground behind an option are layers of their own. A picture is kept as a PNG of twice its size.
- Hover, press and focus are those of the browser itself (`CSS.forcePseudoState`).

- What the browser has said is kept in `node_modules/.cache/design-kit/readings/` until the library, the stage, a description or a style changes, so a change of a page of the kit is built in half a minute.

## The collections

| Collection   | Modes                         | What it holds                                                                                 |
| ------------ | ----------------------------- | --------------------------------------------------------------------------------------------- |
| `Style`      | Your own, and three examples  | What a designer changes: six colours a side, eight corners, two lines, a shadow, two fonts    |
| `Corners`    | Mochi, Soft, Square, Your own | The eight steps, and those between them that a ring or a low box needs                        |
| `Density`    | Regular, Compact, Roomy       | Heights of controls and room                                                                  |
| `Size`       | one                           | Spaces, corners, lines and widths under the names of the library; they point to the two above |
| `Parts`      | one                           | Lengths of one part, which point there too where they can                                     |
| `Theme`      | the five themes, Your own     | Every colour twice, `light/…` and `dark/…`. Hidden, nobody binds to it                        |
| `Appearance` | Light, Dark                   | The colours one binds to; each points at its two sides in `Theme`                             |
| `Type`       | Mouse, Touch                  | Size, line and weight of the text styles, and the fonts of `Style`                            |
| `Shadows`    | Regular, Soft, None, Your own | What the shadows are made of                                                                  |

A part binds to `Appearance`, `Size`, `Parts` and `Type` and never to `Style`; `design-kit:check` holds that.

## A style of one's own

The page "Make it yours" in the file says it in five steps. Set `Theme`, `Corners` and `Shadows` of a frame or a page to "Your own" and change the values in `Style`; choose a mode of `Density`. The font and the lines of `Style` hold in every theme.

- By hand: FigCraft can mix a variable with a fixed colour or take a share of it, so in "Your own" every colour follows the six inputs of its side, but for those with a meaning: danger, warning, success, AI, days off, the series of charts and code. `kit/follow.ts` finds the rule for each: exact for the values in the file, and fitted to the three examples for others, where it is about 5 % beside what the library works out, and a single ground, such as that of a search hit, up to 20 %. A switch in the dark takes the main colour here, where the library takes the highlight. Look at the contrast afterwards.
- By the library: `mise run design-kit --own '#1f6f78' '#f6c98a' 0.3` works out main colour, highlight and ground, from -1, cool, to 1, warm, as the site does, contrast, dark side and the colours with a meaning included. It writes a copy of the kit with them, or with `--file <path>` the mode "Your own" of that file and nothing else in it. Close the file in the app before.

A part whose height must not follow the density, such as a switch, says `keepsSize` in its description.

## Corners

The browser draws a squircle, a curve of the fourth degree, and first makes the radius fit the box. The nearest corner a design tool has is one with full smoothing and the radius of the browser divided by 1.85, so `--radius-button` is 18.5 px there and 10 px with a smoothing of 100 % here: 0.24 % of the radius beside it at most where the box has room for the curve, and about 0.35 % where it has none and the two corners of a side meet. A box too low for its token has a radius of its own. `design-kit:check` measures the largest distance between the two outlines of every corner and allows half a pixel.

## Presenting

The pages "Presenting" and "Examples" are drawn here and stand for no code: `pages/presenting.ts` has the pieces (boards, notes, marks, arrows, measures, a phone and a browser), `pages/examples.ts` three boards made of them and of the real parts. An arrow is as long as the auto layout lets it be. One that holds on to layers exists only in a board file of FigCraft, not in a design file, and in a `.fig` it is a plain line.

## What it cannot say

- An icon is 16 px and has a line of 1.5 px. In a place for 14 or 20 px the size and the line are set on the instance.
- Three icons are areas and not lines (`Stop`, `Pause`, `AgentFilledIcon`). Exchanged by hand for one with lines, such an icon keeps the colour of the text; the build sets it for the parts that bring one.
- The options of a segmented control are as wide as each other because they fill it. It does not grow by itself with a longer name.
- A chosen name turns bold and takes a little more room; the code keeps that room free.
- A gradient is its first colour, and a pattern, such as the grain of a bar in a chart, is left out: the light over words at work and over a skeleton is not drawn.
- What moves by itself, such as a spinner or a voice, is one picture of its movement.
- The icon of an option in a short row stands without its name; with a count beside it the name has to stay.
- Motion, the frosted ground, fades at the end of a scrolling box and the pressed control that gives way are not drawn.

## As a `.fig`

`figcraft-cli convert design/mochi.figcraft kit.fig` keeps every layer, component, property, style, collection and mode. It leaves out:

- the width of digits (`tnum`) and the exact weight of Outfit: a style falls back to the named weight, and its variable for the weight is no longer bound;
- the CSS name of a variable as code syntax (it stays in the description), the mark that hides `Theme`, and the scope for font weights;
- the links to the code;
- calculations: a colour of "Your own" has the value it had at that moment and follows `Style` no longer. Corners, lines, fonts, density and shadows still do;
- what was put into a slot, so copy an example board, which holds its screens itself;
- some overrides of layers inside instances, so look over a page after it.
