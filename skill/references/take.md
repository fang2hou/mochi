# Take

## Access

The repository is public: no account, token or GitHub CLI is needed. The shadcn CLI finds the present commit with `git` and reads the files from raw.githubusercontent.com, so git has to be installed and both that host and github.com within reach.

## First set-up

1. The project has React 19 and a bundler that takes CSS imports (Vite, Next.js).
2. `components.json` in the root of the project. Write it by hand; `shadcn init` insists on Tailwind. `aliases.ui` is the folder of the parts:

   ```json
   {
     "$schema": "https://ui.shadcn.com/schema.json",
     "style": "new-york",
     "rsc": false,
     "tsx": true,
     "tailwind": {
       "config": "",
       "css": "",
       "baseColor": "neutral",
       "cssVariables": true
     },
     "aliases": {
       "components": "src/ui",
       "ui": "src/ui",
       "lib": "src/ui",
       "hooks": "src/ui",
       "utils": "src/ui/utils"
     }
   }
   ```

   A project that already uses stock shadcn keeps its `components.json`; add `--path src/mochi` to every command instead.

3. Add the first parts (below). The theme comes with any part.
4. Import the theme once, before everything else, in the entry file; after Tailwind's sheet if there is one:

   ```ts
   import "./ui/tokens.css";
   import "./ui/base.css";
   ```

   Each part imports its own sheet.

5. Give the page its height, or `Page` has none: `#root { height: 100%; }`. The body does not scroll; a `ScrollArea` does.
6. Set the language: `<html lang="ja">`. The parts bring their own texts in Japanese, Chinese, Korean, French and English and follow it. Dates and calendars follow any tag, region included (`en-GB`, `de`, `zh-TW`); the words of the parts are English in every other language. Under server rendering put `UiTextProvider` around the app too.

## Marks of payment services

These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

The marks stand by country in `payment-marks`, `payment-marks-japan`, `payment-marks-china` and `payment-marks-us`, those of point programs in `point-marks`, one export for each, so that only those you import are loaded. They have the brands’ own shapes: the symbol alone (`form="compact"`) or with its lettering (`"full"`), in the brand’s colours or in one (`tone="color"`, `"mono"`). In the list and on the card they are quiet in one colour until they are chosen, under the pointer or named by the number; `markTone` keeps one version. They mean no connection or endorsement. `payment-card` brings those of the card networks; a row of `payment-method` takes its own with `mark`, `<PaymentMethod kind="paypay" mark={<PayPayMark />} />`, and shows a plain icon without one. Pass the official files with `marks` (card) and `mark` (row); some brands give theirs only to shops that offer the service. Show only what the shop really accepts (`accepted` on the card), and keep the name of a wallet beside its sign. Where each comes from stands in [THIRD_PARTY_NOTICES.md](https://github.com/fang2hou/mochi/blob/main/preview/public/THIRD_PARTY_NOTICES.md).

A further brand by the same recipe:

1. Take the outline from the brand’s own site and change nothing in it: scale and move it only. If only an open collection has it as a vector, lay it over what the brand shows today; it must cover.
2. Place it in a box 48 high: the symbol in a square, about 36 high if it is a square itself, lower if it is a wide word. Its ink stands in the middle; a shift for its weight is 1 at most.
3. For one colour take the same outline, and leave the letters in a field open. Areas of different colours that touch or overlap keep apart by depth, never by a gap: 1, 0.72 and 0.46 after how dark their colours are. In `mono` the whole closed shape lies in the lightest depth and the deeper areas on it, so that nothing shines through where two meet. An area is what is seen of it: where the file paints one over another, take the upper one off the lower.
4. What is black, dark blue or deep red and has no field is `light-dark(…, #fff)`. No plate below it.
5. Look at it at 24 px beside its neighbours, on white, dark and gold.

## Add parts

The commands of this skill are written with `bunx`. Use the package manager of the project, which its lock file names; one the user asks for goes first:

| Lock file               | In place of `bunx --bun`                                           |
| ----------------------- | ------------------------------------------------------------------ |
| `bun.lock`, `bun.lockb` | `bunx --bun`                                                       |
| `pnpm-lock.yaml`        | `pnpm dlx`                                                         |
| `package-lock.json`     | `npx`                                                              |
| none                    | `bunx --bun` if Bun is installed, else the form of the one that is |

```sh
bunx --bun shadcn@latest add fang2hou/mochi/dialog fang2hou/mochi/field --yes
bunx --bun shadcn@latest add fang2hou/mochi/all --yes     # everything
bunx --bun shadcn@latest list fang2hou/mochi              # what there is
```

- What a part needs, files and npm packages, comes with it. Name all the parts you need in one command.
- **Give it time.** The files are read first and written only at the end, and a dozen parts or `all` take much longer than one. Run it in the background, and do not stop it or start a second one while nothing seems to happen.
- **When a file of the project was changed**, the CLI asks before it overwrites it, even with `--yes`, and an agent without a terminal is stuck with nothing written. Answer no to all: `yes n | bunx --bun shadcn@latest add … --yes`. New files are written, changed ones stay.
- Never add `--overwrite` to get past that question; it replaces the project's changes in every file the part brings.
- "Something went wrong" while many files are read: run the command again.
- `…/dialog#<full commit SHA>` takes a fixed state.

## Find parts through MCP

The shadcn MCP server works with this registry as it is; `components.json` needs no entry. If the agent has the server, pass `fang2hou/mochi` as the registry:

- `search_items_in_registries` with `registries: ["fang2hou/mochi"]` finds a part by its name or purpose.
- `view_items_in_registries` and `get_add_command_for_items` take `fang2hou/mochi/dialog`.

It shows neither props nor samples; those are in `references/parts/<name>.md`.

## Fonts

Add only the languages the product displays. Uninstalled languages fall back to the OS system font.

| Language                        | Item            | Import beside the theme | Size                                   |
| ------------------------------- | --------------- | ----------------------- | -------------------------------------- |
| English and all other languages | `fonts`         | `fonts.css`             | 50 KB                                  |
| Japanese                        | `fonts-ja`      | `fonts-ja.css`          | 3 MB hosted, subsets loaded on demand  |
| Simplified Chinese              | `fonts-zh`      | `fonts-zh.css`          | 17 MB hosted, subsets loaded on demand |
| Traditional Chinese             | `fonts-zh-hant` | `fonts-zh-hant.css`     | 13 MB hosted, subsets loaded on demand |
| Korean                          | `fonts-ko`      | `fonts-ko.css`          | 2 MB hosted, subsets loaded on demand  |

`fonts` covers Latin characters and digits for every language. Each CJK item includes it automatically; import `fonts.css` alongside the language stylesheet.

Because the CLI only writes text files, **run the commands it prints** after adding an item to populate `public/fonts`. Tag inline text in a language other than the page’s with `lang`: `<span lang="zh">李晓明</span>`.

## Light and dark

A project is light until it says otherwise, so taking the theme changes nothing.

- **Follow the system**: `:root { color-scheme: light dark; }` in a sheet of the project, and `<meta name="color-scheme" content="light dark" />` in the head, so that nothing flashes before the sheets arrive.
- **Choose**: the class `dark` or `light` on `<html>`, or on any element, for it and everything inside. The class wins over the system. A remembered choice is put on `<html>` by a small script in the head, before the first paint.

What opens from a part (menu, select, popover, tooltip) takes the side of that part. Dialogs, drawers and toasts take the side of the page.

Rules of the project need nothing more as long as they paint with tokens. A color of its own is written `light-dark(<light>, <dark>)`. Browsers know it since Chrome 123, Firefox 120 and Safari 17.5; for older ones the build has to translate it, as Vite does by default.

## Color themes

The colors as they come are ink and gold. Others are items to add, `theme-matcha` and more, or made of three decisions: [themes](themes.md).

## Beside other things

- **Tailwind v4**: utilities override the parts, `<Button className="w-48" />`. Some token names are Tailwind's too (`--text-note` is 13px here); import the theme later so that ours hold. Its `dark:` follows the system only; where the project sets the class, add `@custom-variant dark (&:where(.dark, .dark *));` to its sheet. `bg-[var(--color-…)]` turns by itself.
- **Stock shadcn parts**: `add fang2hou/mochi/shadcn-bridge --path src/mochi`, and import `shadcn-bridge.css` after the project's global sheet.
- **Next.js**: files that need it begin with `"use client"`.
