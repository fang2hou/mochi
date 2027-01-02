# Take

## Set up, or add parts

One command in the root of the app, for the first part and for every later one. It needs Node.js 22, React 19, TypeScript, and a bundler that supports CSS imports (such as Vite, Next.js or Bun). Tailwind v4 is optional:

```sh
npx @fang2hou/mochi@latest add button dialog
pnpm dlx @fang2hou/mochi@latest add button dialog
bunx @fang2hou/mochi@latest add button dialog
```

Take the form of the project's own package manager, which its lock file names; one the user asks for goes first. No account, token or git is needed. `add all` brings everything, `init` only the styles and settings, `list` shows what there is. The parts lie in the package, and the command:

- copies the parts and prints their folder (such as `src/ui` or `src/components/mochi`), and writes `components.json` if there is none;
- brings the parts that are there already up to date first, so that old and new ones fit, and keeps what was changed in them ([change](change.md#take-a-later-version));
- installs the npm packages that are missing;
- imports the styles: `parts-base.css` in the file the app starts with, or [`tailwind.css`](tailwind.md) in the sheet that imports Tailwind, and the sheets of the themes and fonts that were named;
- moves a rule for `*` in the sheets of the page into `@layer base`, and without Tailwind the rules for bare elements such as `h2` too, so that they hold for the page as before and not inside the parts. What it leaves alone, it says;
- adds a marked block to `AGENTS.md`, and a pointer to it where a file is there that an agent reads in its place: `CLAUDE.md`, `GEMINI.md`, `AGENTS.override.md`, `.junie/AGENTS.md`, and the first of the older rule files (`.rules`, `.cursorrules`, `.windsurfrules`, `.clinerules`, `.github/copilot-instructions.md`, `AGENT.md`). None of them is created;
- writes `mochi.json` beside the parts, with their version and their names;
- says what it did, and what is left to do by hand.

| Option                  | What it does                                                                                         |
| ----------------------- | ---------------------------------------------------------------------------------------------------- |
| `--dry-run`             | Shows what would happen and writes nothing                                                           |
| `-y`, `--yes`           | Asks nothing                                                                                         |
| `-c`, `--cwd <folder>`  | The folder of the app, if it is not this one                                                         |
| `-p`, `--path <folder>` | Where the parts go                                                                                   |
| `--entry <file>`        | The file the app starts with, if it is not found or there are two, such as with both Next routers    |
| `--css <sheet>`         | The sheet that takes the imports: one of several with Tailwind, or a global one instead of the entry |
| `--page`                | mochi has the whole page, see below                                                                  |
| `--no-agents`           | Leaves `AGENTS.md` and the like alone                                                                |
| `--commit <commit>`     | Takes mochi as it was at a commit of `main`, with `update` too; needs git                            |

It asks only in a terminal, and only where the project leaves it open; an agent gets an error that names the option instead. With the Pages Router of Next.js, which takes global sheets only through `pages/_app`, it gathers the sheets of the parts in `mochi-pages.css`, imports that there and keeps it up to date.

## Take a whole screen

A screen is added by its name, together with parts or alone. [The catalogue](catalogue.md#screens) has the names, [pick](pick.md#a-whole-screen-or-single-parts) says when to take one, and `list` shows the screens in a group of their own:

```sh
npx @fang2hou/mochi@latest add connections
```

It brings every part the screen uses, and writes the screen as one file into the folder of the app's components: `src/components/screens/connections/connections.tsx`, or the folder `aliases.components` of `components.json` names. The file belongs to the app from then on. A second `add` and `update` leave it alone; to have the original again, remove it first.

If `list` shows no screens, the published command is older than they are. Then add the parts by the names the file imports, with `--commit main`, save `https://raw.githubusercontent.com/fang2hou/mochi/main/registry/screens/<name>.tsx` to the same place, and point its imports of `@/registry/mochi/ui/` to the folder of the parts. The shadcn CLI takes `fang2hou/mochi/<name>` too, [with its limits](#with-the-shadcn-cli).

Then make it the app's own, in this order:

1. **Put it into a page.** It is a component that needs no props, and most are as high as the window (`100dvh`). Inside a frame that is there already, such as beside a sidebar, give it `100%` in place of `100dvh` and leave out a header the frame has.
2. **Texts.** They are written out in English. Write them anew in the language of the product, or move them to where the app keeps its texts; the words of the parts follow `<html lang>`.
3. **Data.** Samples stand at the top, as constants or in a function such as `useServices`. Replace them with what the app loads, and keep their type as long as it fits.
4. **The server.** What a server would do stands in one function with a short wait, a timer or a promise. Put the request there and keep what it answers, for the waiting, the success and the failure on the page hang on it. Some answers fail on purpose, to show it: take that out.
5. **States.** Loading, empty and failed are not in the file. The catalogue names those its demo shows; their code is in [`preview/demos/<name>.tsx`](https://github.com/fang2hou/mochi/tree/main/preview/demos) of the repository.
6. Remove what the product does not have, then run the type check and `check`.

## Render a component

Import the component from the folder setup printed. For `src/ui/button.tsx`, use this in `src/App.tsx`:

```tsx
import { Button } from "./ui/button";

export default function App() {
  return <Button tone="primary">Save</Button>;
}
```

Keep the export convention of your existing page and adjust the relative path if the folder differs. If the button looks like one of the browser, the app does not load the styles: run the command again with `--entry` and the file the browser starts with, such as `src/frontend.tsx` in Bun's template, not the server's `src/index.ts`.

Then set the language: `<html lang="ja">`. The parts bring their own texts in Japanese, Chinese, Korean, French and English and follow it. Dates and calendars follow any tag, region included (`en-GB`, `de`, `zh-TW`); the words of the parts are English in every other language. Under server rendering, wrapping the app in `<UiTextProvider language="ja">` with the same tag as `<html lang>` is required because the server cannot read `<html lang>` and otherwise renders English. Nor does it know the time zone of the reader: parts that write a moment, such as `timeline`, show it once the page has hydrated, or at once in the zone given as `timeZone`.

## The page

The page stays as it is: its font, size, colors and scrolling are those of the project. The parts take its font, unless `--font-body` or a font item says another, and keep their own sizes, colors and shared rules. Dialogs, drawers and menus work in a page that scrolls by itself.

`--page` lets mochi have the whole page: `base.css` is imported, the page is 14 px on the ground of the theme and as high as the window, and what scrolls is a `ScrollArea`. That suits a new app. Give the element around the app its height, `#root { height: 100%; }`, or `Page` has none.

## With the shadcn CLI

A project that has it set up can use it as before. It adds files, connects nothing and takes much longer:

```sh
npx shadcn@latest add fang2hou/mochi/button fang2hou/mochi/parts-base
npx shadcn@latest list fang2hou/mochi              # what there is
```

- The CLI installs to `aliases.ui` in `components.json`. Import `parts-base.css` from that folder in the browser entry, then use [the button example](#render-a-component). To apply page-wide styles instead, import `tokens.css` followed by `base.css`. With Tailwind v4, add `fang2hou/mochi/tailwind` and import `tailwind.css` in the Tailwind stylesheet instead of importing `parts-base.css` separately. With the Next.js Pages Router, use the command above, which gathers the sheets; the shadcn CLI does not.
- It leaves shared files that are there as they are, so new parts may not fit them. Run `npx @fang2hou/mochi@latest update` afterwards.
- **Give it time.** The files are read first and written only at the end. Run it in the background, and do not stop it or start a second one while nothing seems to happen.
- **When a file of the project was changed**, it asks before it overwrites it, even with `--yes`, and an agent without a terminal is stuck with nothing written. Answer no to all: `yes n | npx shadcn@latest add … --yes`. Never add `--overwrite`; it replaces the project's changes in every file the part brings.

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
