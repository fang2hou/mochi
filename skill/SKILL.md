---
name: mochi
description: Builds, changes and reviews React interfaces with mochi, a design system of React 19 components on Base UI with plain CSS, installed as source files. Use when a project has a folder with mochi's tokens.css and ui- classes, when somebody asks for mochi, for a page or a control in its look, for a change to an installed part, for a later version of one, or for a review of interface code against the design.
compatibility: Needs bun and git, and a way to github.com and mochi.fang2hou.com.
---

# mochi

mochi gives a project the source of its parts, not a package: the files land in one folder of the project and belong to it. What it is worth having for is the feel, and most of that is lost by small things done by hand beside the parts.

## Which page to read

| The task                                        | Read                                                            |
| ----------------------------------------------- | --------------------------------------------------------------- |
| Build a page, a form, a dialog                  | [pick](references/pick.md), then [design](references/design.md) |
| Start a page from a whole screen                | [take](references/take.md#take-a-whole-screen)                  |
| Put mochi into a project, or add a part         | [take](references/take.md)                                      |
| Use mochi beside Tailwind, or rename old tokens | [tailwind](references/tailwind.md)                              |
| Change how a part looks or works; update parts  | [change](references/change.md)                                  |
| Choose a color theme or make one                | [themes](references/themes.md)                                  |
| Write any CSS or markup beside the parts        | [design](references/design.md)                                  |
| Judge a diff or a page                          | [review](references/review.md)                                  |

The props, the command and a sample of each part are in `references/parts/<name>.md`. The commands are written with `npx`; use the package manager of the project, as its lock file says (`references/take.md`). Read the page of a part before you use it; do not guess its props.

## The way of working

1. Find the parts folder: the one whose `tokens.css` has `--squircle-extent`. None means the project is not set up; see [take](references/take.md).
2. For a new page, look first whether one of the screens in [the catalogue](references/catalogue.md#screens) does the same task, and start from it. Else pick a part for each need. Write your own markup only for what no part covers, and then with the tokens.
3. Add what is missing, and import from that folder.
4. After every change of styles, run the check in the root of the project. It knows the installed parts, and each line says what to write instead; errors are to be mended, hints looked at:

   ```sh
   npx @fang2hou/mochi@latest check
   npx @fang2hou/mochi@latest check --page http://localhost:5173/   # measures the running page
   ```

5. Look at the page in a browser: at rest, hover, focus by keyboard, open, empty, long text, a narrow window. Source alone does not show the look.

## Always

<!-- BEGIN:basics, written by `mise run registry` -->

- Use a part before writing markup of your own. Read its page or its source before you use it; never guess a prop.
- Tokens only: `bg-surface`, `text-text-2`, `border-border-strong`, `shadow-floating`, `duration-press` with Tailwind, `var(--color-surface)` in a sheet. No hex, no `gray-500`; the tokens turn dark by themselves, so `dark:` is rarely needed.
- Text takes its size by its role, which grows under a finger: `text-page` for the title of a page, `text-title` for a section, `text-heading` for a heading in it, `text-body` for what is read, `text-note` for what is beside it, `text-label` for a small label. Never a size in px, and never `text-sm` and the like, which are Tailwind's own.
- An icon goes through `Icon`: 14 or 16 beside text, 20 in a title or beside two lines.
- One `primary` button in a view, not one in each card; the others are quieter. The same with `emphasis="strong"` of a `Notice`: only for the one message that must not be missed.
- A row is clearly laid out from the top left or truly centered, never almost. An avatar, badge, switch or button beside text, or an icon beside a title with its second line, stands in the middle of all its lines: `items-center`, with the lines in one element of the class `ui-ink-box`. A small icon before running text that can wrap (`ui-line-sign`), a tick, a bullet or the sign of a `Notice` stays on the first line. A text alone in a box or button is in its true middle.
- In a list of things an icon beside two lines takes `sign`, a quiet ground, and so do all icons of that list; in menus and pickers, and where all rows have one line, it is bare.
- A card has one edge on each side: title, fields, rows and buttons begin and end exactly there. A `ListRow` keeps 12 px for the ground it gets under the pointer, so it is only for rows that are pressed; one that just holds a button or a switch is a plain row, `flex items-center gap-3`.
- Corners one inside the other are parallel: the outer radius is the inner one plus the distance. Use `rounded-card`, `rounded-control`, `rounded-button`; never `rounded-full` on a button.
- Nothing stands between facts side by side, no `·`, `/` or `|`: use `InlineMeta`, a `Badge` or space.

<!-- END:basics -->

And in the whole of a product:

- A value written by hand is a mistake, or a missing token to name in your answer.
- Everything that scrolls is a `ScrollArea`.
- Nothing jumps: a label that changes keeps its width, and work shows inside the button that started it.
- Text is written in the language of the product, not of this conversation; `lang` is set on `<html>`.
