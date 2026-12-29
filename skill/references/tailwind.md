# Tailwind

For a project with Tailwind v4. The parts stay plain CSS; the utilities learn the tokens. A project without Tailwind needs nothing of this page but [the new names](#names).

## Set up

Tailwind first, as its own documentation says, then the one command that adds parts ([take](take.md)):

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button card
```

It adds `@import "./ui/tailwind.css";` below the other imports of the sheet with `@import "tailwindcss"`. That brings `tokens.css` and `parts-base.css`, so the entry file imports neither them nor `base.css`. It prints what is left to do by hand, such as the names for `cn()`. `--css <sheet>` names the sheet where there are several.

## Check

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz check          # --hints shows every hint
```

Reads the sheets and components of the project, with or without Tailwind, in about a second and changes nothing. The exit code is 1 when there is an error, 2 when no parts are found.

| Rule                                     | What it names                                                        | The right way                                                                                             |
| ---------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `class`, `token`, `utility`              | A `ui-` class in no sheet, a token or a utility that nobody defines  | The nearest name, which it says; an old one goes by `rename`, one that only a later mochi has by `update` |
| `value`, `variant`                       | A `data-` value or a word for a prop that the part does not know     | One of those it lists                                                                                     |
| `inside`                                 | A rule or markup for what is inside a part (`.mine .ui-card__title`) | `className` on that piece, a prop, a token, or its root                                                   |
| `color`, `text-size`, `radius` and so on | A value by hand where a token stands                                 | The token. An error in a part, a hint in your own files                                                   |

The names your own sheets define count as well. What is meant to be so is excused by a comment on the same line or the one above, with the reason: `/* mochi-ok: the color of a customer */`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz check --page http://localhost:5173/ http://localhost:5173/orders
```

Opens the addresses, and nothing else, at 390, 768 and 1280 px in the Chrome, Edge or Chromium of the machine or in the one the project's Playwright has fetched, and measures what is drawn. It takes a second or two for each page, downloads nothing and sends nothing anywhere. It names:

- a line, a sign or a control that is almost in the middle of its ground or of the lines beside it, but not quite;
- a corner that is not parallel to the one around it;
- a bare icon beside two lines in a list of things, and an icon far too small or large for its letters;
- a label that is cut without an ellipsis or passes over its edge, and what makes the page wider than the window.

The exit code is 1 when there is a fault, 2 for a wrong address, 3 when there is no browser (`CHROME_PATH` can name one) and 4 when a page does not load. It sees the page as it opens: what is behind a press, a login or a menu has to have an address of its own. What is meant to be so is excused, with all that is in it, by `data-mochi-ok="why"` on the element.

## Utilities

| Tokens                   | Utilities                                                         |
| ------------------------ | ----------------------------------------------------------------- |
| `--color-…`              | `bg-surface`, `text-text-2`, `border-border`, `bg-danger/50`      |
| `--text-…`               | `text-note`, with its line                                        |
| `--radius-…`             | `rounded-card`, `rounded-t-card`, drawn as a squircle like a part |
| `--shadow-…`             | `shadow-floating`                                                 |
| `--font-…`               | `font-body`                                                       |
| `--duration-…`           | `duration-press`                                                  |
| `--ease-…`, `--spring-…` | `ease-arrive`, `ease-spring-snappy`                               |
| `--layer-…`              | `z-popover`                                                       |
| `--width-dialog-…`       | `max-w-dialog-small`                                              |

- They follow light and dark, the theme of the page and a theme class around the element. `bg-surface` seldom needs a `dark:` beside it.
- `--space-…` has no utilities: Tailwind counts in steps of 4 px, the tokens in steps of 2 px. `--space-6`, 12 px, is `p-3`.
- `--ease` alone is `ease-(--ease)`.
- A name the sheet of the project has in its own `@theme` keeps the meaning it has there.

## Dark

`dark:` holds inside the class `dark`, not inside `light`, whichever is nearer, and where the page says `color-scheme: light dark` it follows the system. What a variant in CSS cannot do:

- see `color-scheme` on an element inside the page. Give that element the class `dark` or `light` instead;
- follow the system on `<html>` itself, which has nothing around it to ask. Use the tokens there, or `<body>`;
- follow the system without a class in a browser without style queries: before Chrome 111, Safari 18 and Firefox 151. The classes and the tokens work there.

A `dark` variant in the sheet of the project, such as that of stock shadcn, stays in force. Take it out to have this one.

## cn

`cn()` and `tailwind-merge` take `text-note` for a color, and drop it beside `text-text-2`. Tell them the names once, where the project defines `cn`. The script prints this for the package it finds and leaves the file to you:

```ts
import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      text: [
        "tiny",
        "label",
        "note",
        "body",
        "heading",
        "lead",
        "subtitle",
        "title",
        "page",
      ],
      radius: [
        "tag",
        "tool",
        "control",
        "section",
        "card",
        "dialog",
        "sheet",
        "button",
      ],
      shadow: ["raised", "floating", "compact", "popover"],
    },
  },
});
```

With `tailwind-merge` the same object goes into `extendTailwindMerge`.

## Names

A name that Tailwind or shadcn has too means what it means there. Those of mochi that meant something else have new ones:

| Before           | Now                  | Here                    | In Tailwind or shadcn              |
| ---------------- | -------------------- | ----------------------- | ---------------------------------- |
| `--text-2xs`     | `--text-tiny`        | 11 px                   | none                               |
| `--text-xs`      | `--text-label`       | 12 px                   | 12 px, line 16                     |
| `--text-sm`      | `--text-note`        | 13 px                   | 14 px, line 20                     |
| `--text-md`      | `--text-body`        | 14 px                   | none                               |
| `--text-lg`      | `--text-heading`     | 15 px                   | 18 px, line 28                     |
| `--text-xl`      | `--text-lead`        | 16 px                   | 20 px, line 28                     |
| `--text-2xl`     | `--text-subtitle`    | 18 px                   | 24 px, line 32                     |
| `--text-3xl`     | `--text-title`       | 20 px                   | 30 px, line 36                     |
| `--text-4xl`     | `--text-page`        | 24 px                   | 36 px, line 40                     |
| `--ease-out`     | `--ease-arrive`      | `0.25, 1, 0.5, 1`       | `0, 0, 0.2, 1`                     |
| `--ease-in-out`  | `--ease-move`        | `0.65, 0, 0.35, 1`      | `0.4, 0, 0.2, 1`                   |
| `--ease-in`      | `--ease-leave`       | `0.4, 0, 1, 1`          | the same; renamed with its family  |
| `--color-accent` | `--color-accent-ink` | the ink of main buttons | the quiet ground under the pointer |

Three are shared and stay, for they mean the same: `--color-border`, `--color-popover`, and `--radius-full` as in `rounded-full`.

A project that already has parts runs this once, before it adds or updates one, for new parts ask for the new names:

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz rename --dry-run   # shows each line
bunx mochi@https://mochi.fang2hou.com/setup.tgz rename
```

It changes the installed parts, sheets and code in `src`, `app`, `components` and `lib`, or in the folders named after it, and leaves what stands in an `@theme`. The classes `text-sm`, `ease-out` and the like are not changed: they have Tailwind's values from now on. Where one stood for the size of mochi, write `text-note`.
