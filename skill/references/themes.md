# Themes

A theme is one small sheet with the colors of `tokens.css` in other hues, for the light and the dark. No name changes, and a project without one looks as it always has.

## Choose one

| Item               | Name         | What it is                                                       | Main      | Highlight | Paper       |
| ------------------ | ------------ | ---------------------------------------------------------------- | --------- | --------- | ----------- |
| `theme-ink`        | Ink and gold | Sepia ink on warm paper, and gold for the next thing to look at. | `#3e2c18` | `#f3d07d` | warm        |
| `theme-technology` | Technology   | Clear blue on cool white.                                        | `#1a56c4` | `#a9d8f5` | cool        |
| `theme-strawberry` | Strawberry   | Strawberry red on white, and blush for what is selected.         | `#d02a47` | `#ffc0c4` | warm        |
| `theme-matcha`     | Matcha       | Deep tea green on cream, and young leaves for what is selected.  | `#4a6a24` | `#cbdc97` | warm        |
| `theme-sesame`     | Black sesame | Black and white with a breath of warmth.                         | `#262524` | `#cbc8c3` | nearly gray |

The tokens page of the site shows all of them at work. Ink and gold is what `tokens.css` has already: a page needs `theme-ink` only when it or a part of it stands beside other themes. Take the one that suits the product; when nobody has named a color, take none.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz theme-matcha
```

It is imported after `tokens.css`, or after the sheet that brings it, `parts-base.css` or `tailwind.css`; the command does that too.

Light and dark are chosen as before ([take](take.md)); a theme has both sides.

## Several on one page

Each sheet has a class of its own name, for `<html>` or any element: `<section class="ui-theme-strawberry">`. The class wins over what holds for the page, and what opens from a part inside (menu, select, popover, tooltip) goes along. Dialogs, drawers and toasts keep the theme of the page. Without a class the sheet imported last holds for the page, so put the class on `<html>` as soon as there are two, `ui-theme-ink` for ink and gold. A remembered choice is put there by a small script in the head, before the first paint.

## Change it while the page is open

Change the class on `<html>`, for the theme as for `dark` and `light`, and end the transitions this starts, in the same step. Otherwise every control fades by itself, some after the others, and the browser works out their styles in each frame:

```ts
document.documentElement.classList.replace("ui-theme-ink", "ui-theme-matcha");
for (const animation of document.getAnimations())
  if (animation instanceof CSSTransition && !animation.currentTime)
    animation.finish();
```

For a soft change put both into the callback of one `document.startViewTransition`. Read no color back in between, and add nothing to the page to do so.

## Make one

Three decisions are enough: the main color, the highlight and the warmth of the paper, from -1 (cool) to 1 (warm). Try them on the tokens page of the site and copy the sheet, or write it here from the `tokens.css` of the project:

```sh
bun <this skill>/scripts/theme.ts --main '#1f3b57' --highlight '#f3d07d' --warmth 0.5 --tokens src/ui/tokens.css > src/theme.css
```

Import it as above. The rest follows by calculation, in OKLCH:

- Every token keeps the lightness it has in `tokens.css` and takes the hues of the theme. What could not be read then moves in lightness until letters reach a contrast of 4.5 and edges 3, on both sides. So a pale main color comes out darker on the button than it was given.
- The dark side of the main color, of danger, warning, success and AI, of their signs and of their lines is worked out from the light one, by `scripts/dark-side.ts`:
  - The hue stays; only lightness and chroma move, so red stays red and does not turn pink.
  - The lightness goes as far as it has to: 4.5 for letters on every ground of theirs and 6 on the page, 6 for signs, about 2.2 for the line of a notice. Orange and gold are never deeper than 0.76 and green 0.74, or they turn brown and dull.
  - Black turns light and keeps its rank among the inks. Large grounds have little chroma.
  - Two colors that can be told apart in the light can be told apart in the dark.
- Danger stays red, warning orange to yellow, success green, AI blue. Each moves out of the way of the main color and of one another. Where the main color is a red or a green, the button that deletes goes deeper too, and warning and success step aside in lightness as far as they stay readable.
- Information has no color of its own, it is ink. Beside a red main color danger goes toward wine, and the days off in a calendar are a quieter ink instead of red.
- The main color paints the main button, links and what is chosen; the highlight is only ever a ground. It may be a neighbor of the main color or its opposite. A pale, clear one looks best.

A theme does not take over the work of the signs. What deletes has its icon and its word in every theme, and so has every state: about one man in twelve cannot tell some of the hues apart, and beside a red main color nobody is helped by a second red alone.

Do not change single colors in the written sheet. To correct one, set it in the project's own sheet after it ([change](change.md)), on both sides, and measure its pairs. After an update of `tokens.css` write the sheet again.
