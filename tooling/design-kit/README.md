# The design kit

`mise run design-kit` builds `design/mochi.figcraft` from nothing: the variables from the tokens, the styles from the type scale and the shadows, the icons, and each part from the part itself as it runs in Chrome. Nobody edits the file by hand, for the next build writes it anew. The same source gives the same bytes. It needs `figcraft-cli` 0.20, Google Chrome and the font Outfit from Google Fonts in the system.

## Add a part

1. Write `parts/<name>.tsx`, named like its file in `registry/ui`. That one file is the whole of it: the page, the group, the title and the purpose come from `registry.json`, so two people add two parts without meeting.
2. Look at a draft: `mise run design-kit <name>` builds the part and what it holds into `node_modules/.cache/design-kit/<name>.figcraft`, in a few seconds.
3. `mise run design-kit:check <name>` lays every variant over the real part. Mend the description until it is quiet, and look at `check-<Component>.png` in the same folder: the part, the component, and what differs in red.
4. Build the whole file last. After a merge do not mend a conflict in `design/mochi.figcraft`; build it again.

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
| `code`              | What a developer writes for it, which the program shows beside the component                                                                         |

`parts/button.tsx` is the model for a part alone, `parts/dialog.tsx` for one that holds others, `parts/select.tsx` for one that opens. A part inside another one becomes an instance as soon as both have a description; until then its layers are drawn in place.

## How it reads a part

- Every colour token gets a colour of its own for a moment and every length a tenth of a thousandth of a pixel, so what the browser works out says which token it came from. Colours are read on both sides like this, and in all ten looks as they are.
- One token on both sides is bound as it is. A token with some transparency is `shade/<token>/<percent>`. What is mixed, or another token on each side, is a variable of the part, such as `Switch/ground/hover`, with a value for every theme.
- A length that is no token is in the collection `Parts`, under the name of the part.
- Hover, press and focus are those of the browser itself (`CSS.forcePseudoState`).

## The collections

| Collection   | Modes           | What it holds                                                          |
| ------------ | --------------- | ---------------------------------------------------------------------- |
| `Theme`      | the five themes | Every colour twice, `light/…` and `dark/…`. Hidden, nobody binds to it |
| `Appearance` | Light, Dark     | The colours one binds to; each points at its two sides in `Theme`      |
| `Size`       | one             | Spaces, corners and widths of the tokens                               |
| `Parts`      | one             | Lengths of one part                                                    |
| `Type`       | Mouse, Touch    | Size, line and weight of the text styles                               |

A corner is written without the reach that a squircle needs in the browser: `--radius-button` is 18.5 px there and 10 px with a smoothing of 60 % here.

## What it cannot say

- An icon is 16 px and has a line of 1.5 px. In a place for 14 or 20 px the size and the line are set on the instance.
- Three icons are areas and not lines (`Stop`, `Pause`, `AgentFilledIcon`). Exchanged by hand for one with lines, such an icon keeps the colour of the text; the build sets it for the parts that bring one.
- The options of a segmented control are as wide as each other because they fill it. It does not grow by itself with a longer name.
- A chosen name turns bold and takes a little more room; the code keeps that room free.
- Motion, the frosted ground, fades at the end of a scrolling box and the pressed control that gives way are not drawn.

## As a `.fig`

`figcraft-cli convert design/mochi.figcraft kit.fig` keeps every layer, component, property, style, collection and mode. It leaves out:

- the width of digits (`tnum`) and the exact weight of Outfit: a style falls back to the named weight, and its variable for the weight is no longer bound;
- the CSS name of a variable as code syntax (it stays in the description), the mark that hides `Theme`, and the scope for font weights;
- the links to the code;
- some overrides of layers inside instances, so look over a page after it.
