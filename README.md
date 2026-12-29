# mochi

**Live preview: <https://mochi.fang2hou.com/>**

Over 100 React 19 components—from core UI to AI agent interfaces—built on [Base UI](https://base-ui.com) and plain CSS, with no Tailwind required. Copy the source files into your project with the shadcn CLI and edit them freely.

Named after the Japanese rice cake, mochi has a soft, responsive feel: rounded squircle corners that nest cleanly, warm surfaces, springy interactions, and smooth transitions without layout shift.

Keyboard navigation, focus management, and screen reader roles and labels come built in through Base UI.

A [star on GitHub](https://github.com/fang2hou/mochi) helps more people see mochi.

- The live preview includes interactive examples, copyable code, prop tables, and design tokens for every component in English, Japanese, Simplified and Traditional Chinese, Korean, and French.
- Set up with a coding agent in one step using [the setup prompt, agent skill, and MCP configuration](#set-up-with-your-agent).
- Contributing and architecture guidelines: [AGENTS.md](AGENTS.md).

## Set up with your agent

Copy this prompt and paste it into your coding agent. It installs mochi in your project, adds the skill, connects MCP, and verifies the setup. The [live site](https://mochi.fang2hou.com/) also provides the prompt in Japanese, Simplified and Traditional Chinese, Korean, and French.

<details>
<summary>Setup prompt</summary>

````text
Set up mochi in this project, along with its agent skill and MCP server.

mochi is a React 19 component library built on Base UI and plain CSS. The shadcn CLI copies component source files directly into the project.
Repository: https://github.com/fang2hou/mochi
Live preview: https://mochi.fang2hou.com/

Ground rules
- Inspect the project first and follow its existing conventions.
- Ask me before overwriting, replacing, or deleting any file or setting, or changing anything outside this project.
- Never pass --overwrite. If the CLI prompts to overwrite a file, answer no and show me the diff.
- Commands below use bun. If the project's lockfile belongs to a different package manager, follow the lockfile and change the commands accordingly (bunx, pnpm dlx, or npx). If there is no lockfile, use bun if installed; otherwise use a package manager available on the machine.
- Make sure git is installed.
- Do not create any commits.

1. Check the project
mochi requires React 19, TypeScript, and a bundler that supports CSS imports (like Vite or Next.js). If there is no React app in this folder yet, ask me before creating one with this command and then installing dependencies with the package manager:
```sh
bunx create-vite@latest . --template react-ts --no-interactive
```

2. Add mochi
Use A if the project uses Tailwind CSS v4, otherwise B.

A. With Tailwind CSS v4
Run this in the project root. The script adds the component, connects it to the stylesheet that imports Tailwind, and adds a marked block of design rules to AGENTS.md. It creates components.json only if there is none, and leaves no file of its own behind.
```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button
```
- The page keeps its own font, text size, and scrolling. For a new app, ask me whether mochi should style the whole page; if so, add --page.
- If I do not want AGENTS.md or CLAUDE.md changed, add --no-agents.
- Show me the notes the script prints at the end, and ask before acting on them. Do not import tokens.css or base.css yourself.

B. Without Tailwind CSS v4
If there is no components.json in the project root, create one with this content. Components go into the folder set under aliases (change src/ui if this project puts source files elsewhere):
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
If components.json already exists, leave it alone, pass --path src/mochi to the command below, and update the import paths to match.
```sh
bunx --bun shadcn@latest add fang2hou/mochi/button --yes
```
Import the tokens and base styles once in the app's entry file (src/main.tsx, or app/layout.tsx in Next.js), after Tailwind v3 if the project uses it and before the app's own stylesheets:
```ts
import "./ui/tokens.css";
import "./ui/base.css";
```

In both cases, set the lang attribute on <html> to match the app's UI language.

3. Install the skill
If the mochi skill is already installed, this command replaces it, so ask me first. Run the command for your agent:
- Claude Code: bunx skills add fang2hou/mochi --agent claude-code --yes
- Codex: bunx skills add fang2hou/mochi --agent codex --yes
- Other agents: bunx skills add fang2hou/mochi --agent <name> --yes
  Look up <name> in https://github.com/vercel-labs/skills/blob/main/docs/agents.md.

4. Connect the shadcn MCP server
The shadcn MCP server reads mochi directly from GitHub, so components.json does not need a custom registry entry. If a shadcn server is already configured, keep it as is.
- Claude Code: claude mcp add --scope project shadcn -- bunx --bun shadcn@latest mcp
- Codex: codex mcp add shadcn -- bunx --bun shadcn@latest mcp
  This edits ~/.codex/config.toml outside the project, so ask me first.
- Other agents: if you use an mcpServers config file, merge this entry in without removing existing servers:
```json
{
  "mcpServers": {
    "shadcn": {
      "command": "bunx",
      "args": ["--bun", "shadcn@latest", "mcp"]
    }
  }
}
```
  If you use a different config format (like OpenCode), follow its docs to add the same server.

5. Check that everything works
- Run bunx --bun shadcn@latest list fang2hou/mochi and confirm it lists mochi's components.
- Confirm SKILL.md exists in the folder printed in step 3.
- Run type checking and a production build, and make sure both pass.
- If I need to restart or approve the MCP server before it works, tell me. If it is already active, test it by looking up dialog in fang2hou/mochi.

When you finish, list the files you created or changed, anything you skipped, and any steps left for me. Always read the mochi skill before building UI with mochi.
````

</details>

Or set it up manually. Commands below use `bunx`; only the runner prefix changes for other package managers. On the [site](https://mochi.fang2hou.com/), you can switch all commands to your preferred package manager.

| Package manager | Instead of `bunx --bun shadcn@latest …` | MCP server command           |
| --------------- | --------------------------------------- | ---------------------------- |
| pnpm            | `pnpm dlx shadcn@latest …`              | `pnpm dlx shadcn@latest mcp` |
| npm             | `npx shadcn@latest …`                   | `npx shadcn@latest mcp`      |

### Agent Skill

[The skill](skill/SKILL.md) teaches your agent which component to pick, how to customize it, and which design rules to follow when building or reviewing UI. It includes generated prop docs and usage snippets for every component, plus a static design checker.

| Agent       | Command                                                    | Install path     |
| ----------- | ---------------------------------------------------------- | ---------------- |
| Claude Code | `bunx skills add fang2hou/mochi --agent claude-code --yes` | `.claude/skills` |
| Codex       | `bunx skills add fang2hou/mochi --agent codex --yes`       | `.agents/skills` |

For other agents, `bunx skills add fang2hou/mochi` prompts for an install folder.

### MCP

Your agent can search and install mochi components through the [shadcn MCP server](https://ui.shadcn.com/docs/mcp). Because the server reads the registry directly from GitHub, `components.json` needs no registry entry; reference the registry by name in prompts (for example, "Find a date picker in fang2hou/mochi").

| Agent       | Command                                                                 | Config path                       | Next step                                           |
| ----------- | ----------------------------------------------------------------------- | --------------------------------- | --------------------------------------------------- |
| Claude Code | `claude mcp add --scope project shadcn -- bunx --bun shadcn@latest mcp` | `.mcp.json`                       | Approve `shadcn` the next time Claude Code launches |
| Codex       | `codex mcp add shadcn -- bunx --bun shadcn@latest mcp`                  | `~/.codex/config.toml` (globally) | Restart Codex                                       |

Other agents that support `mcpServers` can use this configuration (for example, `.pi/mcp.json` in [Pi](https://github.com/earendil-works/pi/blob/main/packages/coding-agent/docs/mcp.md)):

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "bunx",
      "args": ["--bun", "shadcn@latest", "mcp"]
    }
  }
}
```

OpenCode uses its own config format; see [its documentation](https://opencode.ai/docs/mcp-servers/).

## Manual installation

The shadcn CLI fetches components directly from this repository. It requires [git](https://git-scm.com) locally and no account. Commands below use `bunx`; see [Set up with your agent](#set-up-with-your-agent) for pnpm and npm equivalents.

**1. Configure `components.json`.** Because `shadcn init` requires Tailwind, create `components.json` directly instead. Relative paths work as aliases, so you don't need to touch `tsconfig.json`, `package.json`, or install Tailwind:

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

`aliases.ui` sets the target directory. Every mochi file (components, hooks, helpers, and CSS) lands in that folder and uses relative imports, so you can place it anywhere.

If your project already uses stock shadcn/ui, keep your existing `components.json` and pass `--path src/kit` when adding mochi components.

**2. Add components.**

```sh
bunx --bun shadcn@latest add fang2hou/mochi/all        # install all components
bunx --bun shadcn@latest add fang2hou/mochi/dialog     # install one component and its dependencies
bunx --bun shadcn@latest list fang2hou/mochi           # list available items
```

**3. Import base styles once** at the top of your entry file (`src/main.tsx`, or `app/layout.tsx` in Next.js):

```ts
import "./ui/tokens.css";
import "./ui/base.css";
```

Each component imports its own stylesheet automatically.

- **Viewport height.** `base.css` sets `html` and `body` to `100%` height and hides the native browser scrollbar so panes scroll inside `ScrollArea`. Set height on your app root as well: `#root { height: 100%; }`.
- **Fonts.** `bunx --bun shadcn@latest add fang2hou/mochi/fonts` installs `fonts.css` (import alongside `tokens.css`) and the font license. It loads Outfit for Latin characters and digits in every language (50 KB across three weights). Because the CLI only writes text files, it prints commands to download the `.woff2` files into `public/fonts`.
- **Japanese, Chinese, and Korean fonts** are separate registry items that include `fonts` automatically, so projects only add what they need: `fonts-ja` (M PLUS 1p, 3 MB in 360 unicode-range subsets), `fonts-zh` (IBM Plex Sans SC, 17 MB in 648), `fonts-zh-hant` (IBM Plex Sans TC, 13 MB in 618), and `fonts-ko` (LINE Seed KR, 2 MB in 188). Browsers only download the subsets used on screen. Import the stylesheet alongside `fonts.css` and run the printed commands. Without these items, text falls back to the OS system font.
- **Language attributes.** Set `lang` on `<html>` and on any inline span in another language (`<span lang="zh">李晓明</span>`) so font selection, line breaking, and spacing adapt automatically.
- **Built-in localization.** Component UI strings ship in Japanese, Simplified and Traditional Chinese, Korean, French, and English. Components read `<html lang>` by default, or `UiTextProvider` from `ui-text`, and every string can be overridden via props. `UiTextProvider` is required for server rendering because `<html lang>` is not available on the server; without it, the server sends English and switches to the page language only in the browser.
- **Next.js.** Files that need the browser start with `"use client";`. All others, such as `Card`, `Badge`, `Notice`, `Table`, and `Icon`, also render in Server Components.
- **Icons.** Components use outline icons from `lucide-react` by default. `Icon` also supports `lucide-extended-react` (`bun add lucide-extended-react`): filled icons for active toggle states (`pressedIcon` on `Toggle`) and duotone icons at `20px` and above for quiet display areas like `EmptyState`. AI-specific icons (`AgentIcon`, `SubAgentIcon`, `ThinkingIcon`, `VoiceIcon`) ship in the `agent-icons` item.

### Using with Tailwind v4

If your project uses Tailwind v4, one command replaces the manual steps above, whether the project is new or already uses stock shadcn/ui:

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button card
pnpm dlx https://mochi.fang2hou.com/setup.tgz button card
npx --allow-remote=root https://mochi.fang2hou.com/setup.tgz button card
```

It adds the components you name, connects them to the stylesheet that imports Tailwind, and adds a short marked block of design rules to `AGENTS.md`, with a pointer to it in files such as `CLAUDE.md` or `GEMINI.md` that are there already (skip with `--no-agents`). Agents without a project find the same rules and a Markdown page for every part at [llms.txt](https://mochi.fang2hou.com/llms.txt). It runs straight from mochi.fang2hou.com, leaves no file of its own behind, never overwrites your files, and is safe to run again.

By default, your page keeps its own font, text size, and scrolling. Add `--page` to let mochi style the whole page, which suits a new app.

Every token then has a utility that follows themes and light or dark mode, with editor completion: `bg-surface`, `text-text-2`, `border-border`, `rounded-card`, `shadow-floating`, `duration-press`. Tailwind's own names keep Tailwind's values: `text-sm` is `14px`, and mochi's sizes are named by role (`text-note`, `text-body`, `text-title`). All stylesheets declare Tailwind's cascade layer order, so utilities override component styles (`<Button className="w-48" />`).

See [the Tailwind page](skill/references/tailwind.md) for the full mapping, the `dark:` variant, and `cn()`.

**Upgrading from an earlier version:** the tokens for text sizes, easing curves, and the main accent color have new names, such as `--text-note` and `--color-accent-ink`. Before you add or update components, with or without Tailwind, run `bunx mochi@https://mochi.fang2hou.com/setup.tgz rename` ([all names](skill/references/tailwind.md#names)).

### Using alongside stock shadcn/ui

```sh
bunx --bun shadcn@latest add fang2hou/mochi/shadcn-bridge --path src/kit
```

`shadcn-bridge.css` maps shadcn CSS variables (`--background`, `--primary`, `--border`, `--radius`, etc.) to mochi tokens. Import it after your project's global stylesheet.

## Updating components

```sh
bunx --bun shadcn@latest add fang2hou/mochi/button --diff        # preview upstream changes per file
bunx --bun shadcn@latest add fang2hou/mochi/button --overwrite   # overwrite local files with upstream
```

`--diff` compares the registry against your local files without writing anything (`all` checks every installed item). Commit your work before running `--overwrite`: `git diff` shows incoming changes, and `git checkout -p` lets you restore local customizations. Unchanged files are skipped. Append `#<commit>` (for example, `…/button#<commit>`) to pin an exact revision.

If the CLI prints `"Something went wrong"` while fetching a large batch, rerun the command—each file is fetched individually from GitHub.

## Customizing

You own the installed files and can edit them directly. For common adjustments that don't require editing component source:

- **Tokens (colors, radii, spacing, durations)**: override CSS variables in an unlayered `:root { … }` block loaded after `tokens.css`. Unlayered rules take precedence over `@layer`.
- **Single-instance styling**: pass `className` with plain CSS or Tailwind utilities.
- **Polymorphic rendering**: pass the `render` prop, just like Base UI (`<Button render={<a href="…" />} />`).

Improvements that benefit everyone are welcome upstream via issues or pull requests, where `--diff` makes them easy for downstream projects to adopt.

## Color system

The default palette is ink and gold, unless you load a [theme](#themes). Visual hierarchy comes from sepia ink contrast rather than bright brand hues: primary buttons, active selections, and links use dark ink, while gold is reserved for subtle backgrounds and borders—never text or solid button fills. Accent, danger, warning, success, and AI tokens share a consistent lightness scale (ink for text and solid fills, tint and fill for backgrounds, line for borders) so semantic roles can swap without shifting contrast. Visit the [tokens page](https://mochi.fang2hou.com/#/tokens) to inspect every swatch and contrast ratio.

## Themes

```sh
bunx --bun shadcn@latest add fang2hou/mochi/theme-matcha
```

`theme-technology`, `theme-strawberry`, `theme-matcha`, and `theme-sesame` are standalone CSS stylesheets. Import one after `tokens.css`; without one, the default ink-and-gold palette applies. `theme-ink` re-declares the default palette explicitly so you can scope it alongside other themes. Every theme also defines a scoping class (`ui-theme-matcha`) that can be placed on `<html>` or any container to mix multiple themes on one page.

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

## License

mochi is released under the [MIT License](LICENSE), excluding the mochi wordmark and third-party assets listed below.

## Third-party licenses

The preview bundles Outfit, M PLUS 1p, LINE Seed KR, and IBM Plex Sans under the SIL Open Font License (see `OFL.txt` in each subfolder of [preview/public/fonts](preview/public/fonts)). Outfit is instanced and subsetted, and M PLUS 1p and LINE Seed KR are subsetted, by [make-fonts.py](tooling/make-fonts.py), while IBM Plex Sans uses the official files unmodified. Licenses for npm packages bundled in the published site are listed at [licenses.md](https://mochi.fang2hou.com/licenses.md), and attributions for adapted code snippets appear in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). The two filled thumb icons in [thumb-icons.ts](registry/ui/thumb-icons.ts) come from `lucide-extended` under the ISC License, included inline so the license travels with the file.

The marks in the `payment-marks` and `point-marks` files of [registry/ui](registry/ui) are the marks of the brands in their own shapes, taken from the files listed in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). They are for examples, belong to the owners of the brands, are not covered by the MIT License, and imply no connection or endorsement. Replace them with the official files and follow each brand’s guidelines before going live.

The mochi wordmark outlines in [brand](brand), [tooling/brand.ts](tooling/brand.ts), and the preview site are derived from the Tokyo Matcha font by Khurasan Studio and are not covered by the MIT License. The font file itself is not distributed in this repository.
