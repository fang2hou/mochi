# Take

## Access

The repository is public: no account, token or GitHub CLI is needed. git has to be installed, and both github.com and mochi.fang2hou.com within reach.

## Set up, or add parts

One command in the root of the app, for the first part and for every later one. It needs React 19, TypeScript, and a bundler that supports CSS imports (such as Bun, Vite, or Next.js). Tailwind v4 is optional:

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button card
pnpm dlx https://mochi.fang2hou.com/setup.tgz button card
npx --allow-remote=root https://mochi.fang2hou.com/setup.tgz button card
```

Take the form of the project's own package manager, which its lock file names; one the user asks for goes first. `all` in place of the names brings everything. It fetches from GitHub in a few seconds, and:

- copies the parts and prints their folder (such as `src/ui` or `src/components/mochi`), and writes `components.json` if there is none;
- brings the parts that are there already up to date first, so that old and new ones fit, and keeps what was changed in them ([change](change.md#take-a-later-version));
- installs the npm packages that are missing;
- connects `parts-base.css` in the application entry or a global stylesheet. For Tailwind v4, it connects [`tailwind.css`](tailwind.md) in the sheet that imports Tailwind. Setup also imports requested theme or font sheets;
- moves a universal reset into `@layer base` only in the stylesheet you choose to wire. It reports resets in other recognized stylesheets without editing them;
- adds a marked block to `AGENTS.md`, and a pointer to it where a file is there that an agent reads in its place: `CLAUDE.md`, `GEMINI.md`, `AGENTS.override.md`, `.junie/AGENTS.md`, and the first of the older rule files (`.rules`, `.cursorrules`, `.windsurfrules`, `.clinerules`, `.github/copilot-instructions.md`, `AGENT.md`). None of them is created;
- writes `mochi.json` beside the parts, with their commit and their names;
- says what it did, and what is left to do by hand.

| Option                                             | What it does                                                                                     |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| `--dry-run`                                        | Shows what would happen and writes nothing                                                       |
| `--page`                                           | mochi has the whole page, see below                                                              |
| `--no-agents`                                      | Leaves `AGENTS.md` and the like alone                                                            |
| `--commit <commit>`                                | Takes mochi as it was at a commit of `main`, with `update` too                                   |
| `--path <folder>`                                  | Set the component folder inside the app                                                          |
| `--framework <name>`                               | Use `vite`, `bun`, `next-app`, `next-pages`, or `custom`                                         |
| `--entry <file>`, `--html <file>`, `--css <sheet>` | Select an existing JS/TS app entry, HTML entry, or global stylesheet; Next.js does not need HTML |
| `--non-interactive`                                | Never prompt                                                                                     |
| `--force`                                          | Skip detection; in noninteractive mode, give the path to wire explicitly                         |
| `--copy-only`                                      | Copy files and record the revision without wiring the app or installing dependencies             |

In a terminal, approve or override the framework suggestion and select the app entry and stylesheet. In CI or another noninteractive environment, pass the flags when the project or entry is unknown or ambiguous. `--dry-run` also never prompts. `--force` does not bypass React and path validation or replace foreign files. Do not combine `--copy-only` with wiring options; follow the manual CSS and package instructions it prints.

With the Next.js Pages Router, setup uses the existing `pages/_app` or `src/pages/_app` and collects local component CSS imports in `mochi-pages.css`. Use an existing root layout for the App Router. For a project with both routers, choose one explicitly and wire each root that uses the copied components. If the selected global stylesheet is not already loaded by the app, connect it yourself.

After the npm release, the same CLI runs as `npx @fang2hou/mochi@latest button` or `bunx @fang2hou/mochi@latest button`. Until then, use the hosted setup or the registry commands below.

## Render a component

Import the component from the folder setup printed. For `src/ui/button.tsx`, use this in `src/App.tsx`:

```tsx
import { Button } from "./ui/button";

export default function App() {
  return <Button tone="primary">Save</Button>;
}
```

Keep the export convention of your existing page and adjust the relative path if the folder differs. Before checking the page, make sure the browser loads the shared stylesheet. For example, Bun's React template loads `src/frontend.tsx` from `src/index.html`, not the server entry `src/index.ts`. If setup chose the wrong file, move the import to the browser entry (`import "./ui/parts-base.css";`, with no Tailwind) and pass `--entry src/frontend.tsx` on later runs if needed. With Tailwind v4, load the app stylesheet that now imports `tailwind.css`; do not import `parts-base.css` again.

Then set the language: `<html lang="ja">`. The parts bring their own texts in Japanese, Chinese, Korean, French and English and follow it. Dates and calendars follow any tag, region included (`en-GB`, `de`, `zh-TW`); the words of the parts are English in every other language. Under server rendering, wrapping the app in `<UiTextProvider language="ja">` with the same tag as `<html lang>` is required because the server cannot read `<html lang>` and otherwise renders English. Nor does it know the time zone of the reader: parts that write a moment, such as `timeline`, show it once the page has hydrated, or at once in the zone given as `timeZone`.

Where a package runner may not take a package from an address, the shadcn CLI brings a file that starts the same command and removes itself once it is done (`--keep` lets it stay):

```sh
npx shadcn@latest add fang2hou/mochi/setup --yes
node mochi.mjs button card   # or: bun mochi.mjs button card
```

## The page

The page stays as it is: its font, size, colors and scrolling are those of the project. The parts take its font, unless `--font-body` or a font item says another, and keep their own sizes, colors and shared rules. Dialogs, drawers and menus work in a page that scrolls by itself.

`--page` lets mochi have the whole page: `base.css` is imported, the page is 14 px on the ground of the theme and as high as the window, and what scrolls is a `ScrollArea`. That suits a new app. Give the element around the app its height, `#root { height: 100%; }`, or `Page` has none.

## With the shadcn CLI

A project that has it set up can use it as before. It adds files, connects nothing and takes much longer:

```sh
bunx --bun shadcn@latest add fang2hou/mochi/button fang2hou/mochi/parts-base
bunx --bun shadcn@latest list fang2hou/mochi              # what there is
```

- The CLI installs to `aliases.ui` in `components.json`. Import `parts-base.css` from that folder in the browser entry, then use [the button example](#render-a-component). To apply page-wide styles instead, import `tokens.css` followed by `base.css`. With Tailwind v4, add `fang2hou/mochi/tailwind` and import `tailwind.css` in the Tailwind stylesheet instead of importing `parts-base.css` separately. With the Next.js Pages Router, use mochi setup with `--framework next-pages` to centralize component CSS imports; the shadcn CLI does not do that for you.
- It leaves shared files that are there as they are, so new parts may not fit them. Run `bunx mochi@https://mochi.fang2hou.com/setup.tgz update` afterwards.
- **Give it time.** The files are read first and written only at the end. Run it in the background, and do not stop it or start a second one while nothing seems to happen.
- **When a file of the project was changed**, it asks before it overwrites it, even with `--yes`, and an agent without a terminal is stuck with nothing written. Answer no to all: `yes n | bunx --bun shadcn@latest add … --yes`. Never add `--overwrite`; it replaces the project's changes in every file the part brings.

## Marks of payment services

These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live.

The marks stand by country in `payment-marks`, `payment-marks-japan`, `payment-marks-china` and `payment-marks-us`, those of point programs in `point-marks`, one export for each, so that only those you import are loaded. They have the brands’ own shapes: the symbol alone (`form="compact"`) or with its lettering (`"full"`), in the brand’s colours or in one (`tone="color"`, `"mono"`). In the list and on the card they are quiet in one colour until they are chosen, under the pointer or named by the number; `markTone` keeps one version. They mean no connection or endorsement. `payment-card` brings those of the card networks; a row of `payment-method` takes its own with `mark`, `<PaymentMethod kind="paypay" mark={<PayPayMark />} />`, and shows a plain icon without one. Pass the official files with `marks` (card) and `mark` (row); some brands give theirs only to shops that offer the service. Show only what the shop really accepts (`accepted` on the card), and keep the name of a wallet beside its sign. Where each comes from stands in [THIRD_PARTY_NOTICES.md](https://github.com/fang2hou/mochi/blob/main/preview/public/THIRD_PARTY_NOTICES.md).

A further brand by the same recipe:

1. Take the outline from the brand’s own site and change nothing in it: scale and move it only. If only an open collection has it as a vector, lay it over what the brand shows today; it must cover.
2. Place it in a box 48 high: the symbol in a square, about 36 high if it is a square itself, lower if it is a wide word. Its ink stands in the middle; a shift for its weight is 1 at most.
3. For one colour take the same outline, and leave the letters in a field open. Areas of different colours that touch or overlap keep apart by depth, never by a gap: 1, 0.72 and 0.46 after how dark their colours are. In `mono` the whole closed shape lies in the lightest depth and the deeper areas on it, so that nothing shines through where two meet. An area is what is seen of it: where the file paints one over another, take the upper one off the lower.
4. What is black, dark blue or deep red and has no field is `light-dark(…, #fff)`. No plate below it.
5. Look at it at 24 px beside its neighbours, on white, dark and gold.

## Find parts through MCP

The shadcn MCP server works with this registry as it is; `components.json` needs no entry. If the agent has the server, pass `fang2hou/mochi` as the registry:

- `search_items_in_registries` with `registries: ["fang2hou/mochi"]` finds a part by its name or purpose.
- `view_items_in_registries` takes `fang2hou/mochi/dialog`. Add what you found with the command above.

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

The files of a font are binary, so **run the commands it prints** after adding an item to populate `public/fonts`. Tag inline text in a language other than the page’s with `lang`: `<span lang="zh">李晓明</span>`.

## Light and dark

A project is light until it says otherwise, so taking the theme changes nothing.

- **Follow the system**: `:root { color-scheme: light dark; }` in a sheet of the project, and `<meta name="color-scheme" content="light dark" />` in the head, so that nothing flashes before the sheets arrive.
- **Choose**: the class `dark` or `light` on `<html>`, or on any element, for it and everything inside. The class wins over the system. A remembered choice is put on `<html>` by a small script in the head, before the first paint.

What opens from a part (menu, select, popover, tooltip) takes the side of that part. Dialogs, drawers and toasts take the side of the page.

Rules of the project need nothing more as long as they paint with tokens. A color of its own is written `light-dark(<light>, <dark>)`. Browsers know it since Chrome 123, Firefox 120 and Safari 17.5; for older ones the build has to translate it, as Vite does by default.

## Color themes

The colors as they come are ink and gold. Others are items to add, `theme-matcha` and more, or made of three decisions: [themes](themes.md).

## Beside other things

- **Tailwind v4**: the utilities know the tokens: [tailwind](tailwind.md). They override the parts, `<Button className="w-48" />`.
- **Stock shadcn parts**: add `shadcn-bridge` with the command above, and import `shadcn-bridge.css` after the project's global sheet.
- **Next.js**: files that need it begin with `"use client"`.
