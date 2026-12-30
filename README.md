# mochi

**Live preview: <https://mochi.fang2hou.com/>**

Over 100 React 19 components—from core UI to AI agent interfaces—built on [Base UI](https://base-ui.com) and plain CSS, with no Tailwind required. One command copies the source files into your project, and you can edit them freely.

Named after the Japanese rice cake, mochi has a soft, responsive feel: rounded squircle corners that nest cleanly, warm surfaces, springy interactions, and smooth transitions without layout shift.

Keyboard navigation, focus management, and screen reader roles and labels come built in through Base UI.

A [star on GitHub](https://github.com/fang2hou/mochi) helps more people see mochi.

- The live preview includes interactive examples, copyable code, prop tables, and design tokens for every component in English, Japanese, Simplified and Traditional Chinese, Korean, and French.
- [Add your first component](#installation), or let [your coding agent](#set-up-with-your-agent) do it.
- Contributing and architecture guidelines: [AGENTS.md](AGENTS.md).

## Installation

You need a React 19 app in TypeScript, Node.js 22 or later, and a bundler that takes CSS imports, such as Vite, Next.js or Bun. No app yet? `npx create-vite@latest my-app --template react-ts` makes one. Tailwind CSS v4 is optional.

### 1. Add components

In the folder of your app:

```sh
npx @fang2hou/mochi@latest add button dialog
```

<details>
<summary>pnpm, Bun, Yarn</summary>

```sh
pnpm dlx @fang2hou/mochi@latest add button dialog
bunx @fang2hou/mochi@latest add button dialog
yarn dlx @fang2hou/mochi@latest add button dialog   # Yarn 2 or later
```

</details>

It copies the components with everything they need into `src/ui` (`components/ui` in an app without `src`), installs the npm packages they use, and imports the styles where your app starts. It also writes `components.json` if there is none and adds a block of design rules for coding agents to `AGENTS.md`; `--no-agents` leaves that out. At the end it lists the files it changed.

### 2. Use them

```tsx
import { Button } from "./ui/button";

export default function App() {
  return <Button tone="primary">Save</Button>;
}
```

That is `src/App.tsx` in a Vite app; keep the way your file exports `App`. In Next.js, write it in a page and import from `@/components/ui/button`, or `@/ui/button` with a `src` folder.

Start your app: **Save** is a dark, softly rounded button. The [Button page](https://mochi.fang2hou.com/#/button) has every tone and size.

### 3. Add more, stay up to date

| Command        | What it does                                                                     |
| -------------- | -------------------------------------------------------------------------------- |
| `add <names…>` | Adds components, or all of them with `add all`                                   |
| `init`         | Imports the styles and writes the settings, without a component                  |
| `update`       | Brings your components up to date and [keeps your changes](#updating-components) |
| `check`        | Names what breaks the design in your code, and what to write instead             |
| `list`         | Lists the components there are, and marks yours                                  |

Each runs as `npx @fang2hou/mochi@latest <command>`. The options, also shown by `--help`:

| Option                  | Effect                                                                     |
| ----------------------- | -------------------------------------------------------------------------- |
| `--dry-run`             | Show what would happen, change nothing                                     |
| `-y`, `--yes`           | Ask nothing                                                                |
| `-c`, `--cwd <folder>`  | The folder of the app, if it is not the current one                        |
| `-p`, `--path <folder>` | Where the components go                                                    |
| `--entry <file>`        | The file your app starts with, if it is not found or there are two         |
| `--css <file>`          | The stylesheet that takes the imports, if several import Tailwind          |
| `--page`                | Let mochi style the whole page: font, text size, background, and scrolling |
| `--no-agents`           | Leave `AGENTS.md`, `CLAUDE.md`, and similar files alone                    |
| `--commit <commit>`     | Take the sources of a particular commit; needs Git                         |

### If the button looks like the browser's own

Your app does not load the styles. They are imported here:

- **Vite, Bun and others:** `parts-base.css`, in the script that `index.html` loads, such as `src/main.tsx`.
- **Next.js:** the same in `app/layout.tsx`, or in `pages/_app.tsx` for the Pages Router. The Pages Router takes global styles only there, so the styles of all your components are gathered in `mochi-pages.css`, which `update` keeps current.
- **Tailwind CSS v4:** `tailwind.css` of mochi instead, in the stylesheet that imports `tailwindcss`.

If they went into the wrong file, move the line, or run `add` again with `--entry <file>` or `--css <file>`.

### Good to know

- **Your page stays yours.** It keeps its own font, text size, and scrolling. Rules for `*`, and without Tailwind those for bare elements such as `h2`, move into `@layer base` of your stylesheet, so that they apply to your page as before but not inside the components. `--page` suits a new app: `base.css` then styles the page and sets `html` and `body` to `100%` height, so panes scroll inside `ScrollArea`. Set height on your app root as well: `#root { height: 100%; }`.
- **Fonts.** Add `fonts` for Outfit, which covers Latin characters and digits in every language (50 KB across three weights). The font files are binary, so the command prints how to download them into `public/fonts`.
- **Japanese, Chinese, and Korean fonts** are separate items that include `fonts` automatically, so projects only add what they need: `fonts-ja` (M PLUS 1p, 3 MB in 360 unicode-range subsets), `fonts-zh` (IBM Plex Sans SC, 17 MB in 648), `fonts-zh-hant` (IBM Plex Sans TC, 13 MB in 618), and `fonts-ko` (LINE Seed KR, 2 MB in 188). Browsers only download the subsets used on screen. Without these items, text falls back to the OS system font.
- **Language attributes.** Set `lang` on `<html>` and on any inline span in another language (`<span lang="zh">李晓明</span>`) so font selection, line breaking, and spacing adapt automatically.
- **Built-in localization.** Component UI strings ship in Japanese, Simplified and Traditional Chinese, Korean, French, and English. Components read `<html lang>` by default, or `UiTextProvider` from `ui-text`, and every string can be overridden via props. `UiTextProvider` is required for server rendering because `<html lang>` is not available on the server; without it, the server sends English and switches to the page language only in the browser.
- **Next.js.** Files that need the browser start with `"use client";`. All others, such as `Card`, `Badge`, `Notice`, `Table`, and `Icon`, also render in Server Components.
- **Icons.** Components use outline icons from `lucide-react` by default. `Icon` also supports `lucide-extended-react` (`npm install lucide-extended-react`): filled icons for active toggle states (`pressedIcon` on `Toggle`) and duotone icons at `20px` and above for quiet display areas like `EmptyState`. AI-specific icons (`AgentIcon`, `SubagentIcon`, `ThinkingIcon`, `VoiceIcon`) ship in the `agent-icons` item.

## Set up with your agent

Copy this prompt and paste it into your coding agent. It installs mochi in your project, adds the skill, connects MCP, and verifies the setup. The [live site](https://mochi.fang2hou.com/) also provides the prompt in Japanese, Simplified and Traditional Chinese, Korean, and French.

<details>
<summary>Setup prompt</summary>

````text
Set up mochi in this project, along with its agent skill and MCP server.

mochi is a React 19 component library built on Base UI and plain CSS. Component source files are copied directly into the project.
Repository: https://github.com/fang2hou/mochi
Live preview: https://mochi.fang2hou.com/

Ground rules
- Inspect the project first and follow its existing conventions.
- Ask me before overwriting, replacing, or deleting any file or setting, or changing anything outside this project.
- Commands below use npm. If the project's lockfile belongs to a different package manager, follow the lockfile and change the commands accordingly (bunx, pnpm dlx, or npx). If there is no lockfile, use npm if installed; otherwise use a package manager available on the machine.
- Make sure git is installed.
- Do not create any commits.

1. Check the project
mochi requires React 19, TypeScript, and a bundler that supports CSS imports (like Vite or Next.js). If there is no React app in this folder yet, ask me before creating one with this command and then installing dependencies with the package manager:
```sh
npx create-vite@latest . --template react-ts --no-interactive
```

2. Add mochi
Run this in the project root. It copies the component with everything it needs, installs the npm packages, connects the styles (in the stylesheet that imports Tailwind CSS v4 if there is one, otherwise in the entry file), and adds a marked block of design rules to AGENTS.md. It creates components.json only if there is none, and records the version in mochi.json beside the components.
```sh
npx @fang2hou/mochi@latest add button
```
- The page keeps its own font, text size, and scrolling. For a new app, ask me whether mochi should style the whole page; if so, add --page.
- If I do not want AGENTS.md or CLAUDE.md changed, add --no-agents.
- Show me the notes the command prints at the end, and ask before acting on them. Do not import tokens.css or base.css yourself.
- Use the same command to add more components later. If mochi is already in the project, installed components are updated first, so run it with --dry-run first and show me the result.
- Set the lang attribute on <html> to match the app's UI language.

3. Install the skill
If the mochi skill is already installed, this command replaces it, so ask me first. Run the command for your agent:
- Claude Code: npx skills add fang2hou/mochi --agent claude-code --yes
- Codex: npx skills add fang2hou/mochi --agent codex --yes
- Other agents: npx skills add fang2hou/mochi --agent <name> --yes
  Look up <name> in https://github.com/vercel-labs/skills/blob/main/docs/agents.md.

4. Connect the shadcn MCP server
The shadcn MCP server reads mochi directly from GitHub, so components.json does not need a custom registry entry. If a shadcn server is already configured, keep it as is.
- Claude Code: claude mcp add --scope project shadcn -- npx shadcn@latest mcp
- Codex: codex mcp add shadcn -- npx shadcn@latest mcp
  This edits ~/.codex/config.toml outside the project, so ask me first.
- Other agents: if you use an mcpServers config file, merge this entry in without removing existing servers:
```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```
  If you use a different config format (like OpenCode), follow its docs to add the same server.

5. Check that everything works
- Run npx shadcn@latest list fang2hou/mochi and confirm it lists mochi's components.
- Confirm SKILL.md exists in the folder printed in step 3.
- Run type checking and a production build, and make sure both pass.
- If I need to restart or approve the MCP server before it works, tell me. If it is already active, test it by looking up dialog in fang2hou/mochi.

When you finish, list the files you created or changed, anything you skipped, and any steps left for me. Always read the mochi skill before building UI with mochi.
````

</details>

Or set it up manually. Commands below use `npx`; only the runner prefix changes for other package managers. On the [site](https://mochi.fang2hou.com/), you can switch all commands to your preferred package manager.

| Package manager | Instead of `npx shadcn@latest …` | MCP server command             |
| --------------- | -------------------------------- | ------------------------------ |
| pnpm            | `pnpm dlx shadcn@latest …`       | `pnpm dlx shadcn@latest mcp`   |
| Bun             | `bunx --bun shadcn@latest …`     | `bunx --bun shadcn@latest mcp` |

### Agent Skill

[The skill](skill/SKILL.md) teaches your agent which component to pick, how to customize it, and which design rules to follow when building or reviewing UI. It includes generated prop docs and usage snippets for every component, plus a static design checker.

| Agent       | Command                                                   | Install path     |
| ----------- | --------------------------------------------------------- | ---------------- |
| Claude Code | `npx skills add fang2hou/mochi --agent claude-code --yes` | `.claude/skills` |
| Codex       | `npx skills add fang2hou/mochi --agent codex --yes`       | `.agents/skills` |

For other agents, `npx skills add fang2hou/mochi` prompts for an install folder.

### MCP

Your agent can search and install mochi components through the [shadcn MCP server](https://ui.shadcn.com/docs/mcp). Because the server reads the registry directly from GitHub, `components.json` needs no registry entry; reference the registry by name in prompts (for example, "Find a date picker in fang2hou/mochi").

| Agent       | Command                                                          | Config path                       | Next step                                           |
| ----------- | ---------------------------------------------------------------- | --------------------------------- | --------------------------------------------------- |
| Claude Code | `claude mcp add --scope project shadcn -- npx shadcn@latest mcp` | `.mcp.json`                       | Approve `shadcn` the next time Claude Code launches |
| Codex       | `codex mcp add shadcn -- npx shadcn@latest mcp`                  | `~/.codex/config.toml` (globally) | Restart Codex                                       |

Other agents that support `mcpServers` can use this configuration (for example, `.pi/mcp.json` in [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/mcp.md)):

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "npx",
      "args": ["shadcn@latest", "mcp"]
    }
  }
}
```

OpenCode uses its own config format; see [its documentation](https://opencode.ai/docs/mcp-servers/).

## Working with other tools

### Using with Tailwind v4

Every token has a utility that follows themes and light or dark mode, with editor completion: `bg-surface`, `text-text-2`, `border-border`, `rounded-card`, `shadow-floating`, `duration-press`. Tailwind's own names keep Tailwind's values: `text-sm` is `14px`, and mochi's sizes are named by role (`text-note`, `text-body`, `text-title`). All stylesheets declare Tailwind's cascade layer order, so utilities override component styles (`<Button className="w-48" />`).

See [the Tailwind page](skill/references/tailwind.md) for the full mapping, the `dark:` variant, and `cn()`.

### Using alongside stock shadcn/ui

The command keeps your `components.json` and puts mochi in a folder of its own beside your components, `components/mochi`. Add `shadcn-bridge` to map shadcn CSS variables (`--background`, `--primary`, `--border`, `--radius`, etc.) to mochi tokens, and import `shadcn-bridge.css` after your project's global stylesheet.

### Using the shadcn CLI

If your project already has a `components.json`, you can also add mochi through the shadcn CLI. It writes to `aliases.ui`, where stock shadcn components may have the same filenames.

```sh
npx shadcn@latest add fang2hou/mochi/button fang2hou/mochi/parts-base
npx shadcn@latest list fang2hou/mochi
```

This only copies files. Import `parts-base.css` from the same folder where your app starts, or with Tailwind v4 add `fang2hou/mochi/tailwind` and import its `tailwind.css` in your Tailwind stylesheet. For the Next.js Pages Router use mochi's own command, which moves the style imports where Next.js wants them. The shadcn CLI also leaves shared files as they are, so run `update` afterwards.

## Updating components

```sh
npx @fang2hou/mochi@latest update --dry-run   # show what would change
npx @fang2hou/mochi@latest update
```

Files you have not changed are replaced, your own changes are merged with the new version, and shared files come and go as the components need them. What could not be merged is marked in the file with both versions and listed at the end. The command also shows [the changes](skill/references/changes.md) that need something from your own code, and it does all of this before it adds a new component to an existing setup.

`mochi.json` next to the components records the version they came from; commit it with them. Components without it, such as those added with the shadcn CLI, are recognized by the history of this repository, which needs Git.

## Customizing

You own the installed files and can edit them directly. For common adjustments that don't require editing component source:

- **Tokens (colors, radii, spacing, durations)**: override CSS variables in an unlayered `:root { … }` block loaded after `tokens.css`. Unlayered rules take precedence over `@layer`.
- **Single-instance styling**: pass `className` with plain CSS or Tailwind utilities.
- **Polymorphic rendering**: pass the `render` prop, just like Base UI (`<Button render={<a href="…" />} />`).

Improvements that benefit everyone are welcome upstream via issues or pull requests, where `update` brings them to every project.

## Color system

The default palette is ink and gold, unless you load a [theme](#themes). Visual hierarchy comes from sepia ink contrast rather than bright brand hues: primary buttons, active selections, and links use dark ink, while gold is reserved for subtle backgrounds and borders—never text or solid button fills. Accent, danger, warning, success, and AI tokens share a consistent lightness scale (ink for text and solid fills, tint and fill for backgrounds, line for borders) so semantic roles can swap without shifting contrast. Visit the [tokens page](https://mochi.fang2hou.com/#/tokens) to inspect every swatch and contrast ratio.

## Themes

```sh
npx @fang2hou/mochi@latest add theme-matcha
```

`theme-technology`, `theme-strawberry`, `theme-matcha`, and `theme-sesame` are standalone CSS stylesheets. The command imports the one you add after the tokens; without one, the default ink-and-gold palette applies. `theme-ink` re-declares the default palette explicitly so you can scope it alongside other themes. Every theme also defines a scoping class (`ui-theme-matcha`) that can be placed on `<html>` or any container to mix multiple themes on one page.

Each theme is derived in OKLCH from three inputs: primary color, highlight color, and background warmth. Semantic colors (danger, warning, success, AI) automatically separate from the primary hue and from each other while preserving light and dark contrast ratios. Build a custom theme interactively on the [tokens page](https://mochi.fang2hou.com/#/tokens) and copy the generated CSS, or run `skill/scripts/theme.ts`.

## Development

[mise](https://mise.jdx.dev) manages the pinned Bun version and project tasks. See [AGENTS.md](AGENTS.md) for architecture and design contracts.

```sh
mise run install          # install dependencies and enable git hooks
mise run dev              # start dev preview (set PORT=… to customize)
mise run serve            # build and preview production static bundle
mise run check            # run lint, format, typecheck, tests, registry, examples, and site checks (used by pre-push)
mise run registry         # regenerate registry.json and skill catalog from registry/ui and preview/demos
mise run themes           # regenerate theme CSS files from tokens.css and tooling/theme-presets.ts
mise run review preview   # audit a directory for design contract violations
mise run publish          # check main unless its tree has passed, build it and deploy to gh-pages (--dry-run skips git push)
```

The command is the npm package [`@fang2hou/mochi`](registry/setup), which carries the sources of the components. `mise run package:try` packs it and tries it in a new app; a maintainer releases it with the Release workflow ([tooling](rules/tooling.md#the-package)).

## License

mochi is released under the [MIT License](LICENSE), excluding the mochi wordmark and third-party assets listed below.

## Third-party licenses

The preview bundles Outfit, M PLUS 1p, LINE Seed KR, and IBM Plex Sans under the SIL Open Font License (see `OFL.txt` in each subfolder of [preview/public/fonts](preview/public/fonts)). Outfit is instanced and subsetted, and M PLUS 1p and LINE Seed KR are subsetted, by [make-fonts.py](tooling/make-fonts.py), while IBM Plex Sans uses the official files unmodified. Licenses for npm packages bundled in the published site are listed at [licenses.md](https://mochi.fang2hou.com/licenses.md), and attributions for adapted code snippets appear in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). The two filled thumb icons in [thumb-icons.ts](registry/ui/thumb-icons.ts) come from `lucide-extended` under the ISC License, included inline so the license travels with the file.

The marks in the `payment-marks` and `point-marks` files of [registry/ui](registry/ui) are the marks of the brands in their own shapes, taken from the files listed in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). They are for examples, belong to the owners of the brands, are not covered by the MIT License, and imply no connection or endorsement. Replace them with the official files and follow each brand’s guidelines before going live.

The mochi wordmark outlines in [brand](brand), [tooling/brand.ts](tooling/brand.ts), and the preview site are derived from the Tokyo Matcha font by Khurasan Studio and are not covered by the MIT License. The font file itself is not distributed in this repository.
