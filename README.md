# mochi

**Live preview: <https://mochi.fang2hou.com/>**

Over 100 React 19 components—from core UI to AI agent interfaces—built on [Base UI](https://base-ui.com) and plain CSS, with no Tailwind required. One command copies the source files into your project, and you can edit them freely.

Named after the Japanese rice cake, mochi has a soft, responsive feel: rounded squircle corners that nest cleanly, warm surfaces, springy interactions, and smooth transitions without layout shift.

Keyboard navigation, focus management, and screen reader roles and labels come built in through Base UI.

A [star on GitHub](https://github.com/fang2hou/mochi) helps more people see mochi.

- The live preview includes interactive examples, copyable code, prop tables, and design tokens for every component in English, Japanese, Simplified and Traditional Chinese, Korean, and French.
- [Install and render your first component](#installation).
- Set up with a coding agent in one step using [the setup prompt, agent skill, and MCP configuration](#set-up-with-your-agent).
- Contributing and architecture guidelines: [AGENTS.md](AGENTS.md).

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
- Commands below use bun. If the project's lockfile belongs to a different package manager, follow the lockfile and change the commands accordingly (bunx, pnpm dlx, or npx). If there is no lockfile, use bun if installed; otherwise use a package manager available on the machine.
- Make sure git is installed.
- Do not create any commits.

1. Check the project
mochi requires React 19, TypeScript, and a bundler that supports CSS imports (like Vite or Next.js). If there is no React app in this folder yet, ask me before creating one with this command and then installing dependencies with the package manager:
```sh
bunx create-vite@latest . --template react-ts --no-interactive
```

2. Add mochi
Run this in the project root. It copies the component with everything it needs, installs the npm packages, connects the styles (in the stylesheet that imports Tailwind CSS v4 if there is one, otherwise in the browser entry), and adds a marked block of design rules to AGENTS.md. It creates components.json only if there is none and records the installed revision in mochi.json beside the components.
```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button
```
- The page keeps its own font, text size, and scrolling. For a new app, ask me whether mochi should style the whole page; if so, add --page.
- If I do not want AGENTS.md or CLAUDE.md changed, add --no-agents.
- For unattended runs, pass --non-interactive. If setup cannot identify the framework or files to change, show me the options before choosing a framework, supplying explicit paths, or using --copy-only.
- Show me the notes the command prints at the end, and ask before acting on them. Do not import tokens.css or base.css yourself.
- Use the component folder printed by setup to import Button into a page. Follow the installation example in the repository README and check that the button is styled in the browser, not just that the build passes.
- Use the same command to add more components later. If mochi is already in the project, installed components are updated first, so run it with --dry-run first and show me the result.
- Set the lang attribute on <html> to match the app's UI language.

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

## Installation

### 1. Add a component

From the root of your React 19 and TypeScript app, run the command for your package manager. You need Git and a bundler that supports CSS imports; Tailwind CSS is optional.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz button
pnpm dlx https://mochi.fang2hou.com/setup.tgz button
npx --allow-remote=root https://mochi.fang2hou.com/setup.tgz button
```

Setup copies the named components and their dependencies into your app, installs missing npm packages, and prints the component folder and files it changed. It creates `components.json` if there is none and adds a marked block to `AGENTS.md`. Run it again with other component names, or use `all` for the full collection.

**Once `@fang2hou/mochi` is released**, run `npx @fang2hou/mochi@latest button`, `bunx @fang2hou/mochi@latest button`, or `pnpm dlx @fang2hou/mochi@latest button`. With npm, you can also run `npm install -D @fang2hou/mochi` and use `npm exec -- mochi button`. The npm package bundles the CLI for Node.js 22 or later. Installation still uses Git to fetch component sources from GitHub. Until the first release, use the hosted setup above or the [direct shadcn registry](#using-the-shadcn-cli). The flags below require a CLI build that includes this setup flow.

### Choose a framework and entry

In an interactive terminal, setup suggests a framework and asks where to connect the styles before changing project files. You can accept the suggestion, choose a different framework, select an existing entry or global stylesheet, copy without wiring, or cancel. Next.js does not use an HTML entry.

| Framework    | What setup looks for                                                                   |
| ------------ | -------------------------------------------------------------------------------------- |
| `vite`       | A local module script in root `index.html`                                             |
| `bun`        | A local module script in `src/index.html` or root `index.html`, not Bun's server entry |
| `next-app`   | `app/layout` or `src/app/layout` with a JS/TS extension                                |
| `next-pages` | `pages/_app` or `src/pages/_app` with a JS/TS extension                                |
| `custom`     | An explicit entry or stylesheet; pass `--force` in scripts                             |

In CI, without a terminal, or with `--non-interactive` or `--dry-run`, mochi never prompts. When framework detection is ambiguous, such as a Next.js app using both routers, choose one with `--framework`. When it cannot identify the framework, choose `--copy-only` or pass `--force` and an explicit path. Setup reports unresolved entries and competing Tailwind stylesheets instead of picking one arbitrarily.

| Option               | Effect                                                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `--framework <name>` | Skip framework selection and use the given convention                                                                                                                                                        |
| `--entry <file>`     | Use an existing JS/TS entry instead of detecting it                                                                                                                                                          |
| `--html <file>`      | Resolve the module entry from an existing HTML file; use instead of `--entry`, never with Next.js                                                                                                            |
| `--css <file>`       | Insert CSS imports into an existing global `.css` file; it need not use Tailwind                                                                                                                             |
| `--force`            | Skip detection for a custom project; in noninteractive mode, supply `--entry`, `--html`, or `--css`. React, path, and file ownership checks still apply.                                                     |
| `--copy-only`        | Copy component files and record their revision. Do not wire app styles, create `components.json`, edit agent files, or install npm dependencies. Setup prints the manual imports and any dependency command. |
| `--non-interactive`  | Never prompt                                                                                                                                                                                                 |
| `--dry-run`          | Preview changes without writing project files or installing packages                                                                                                                                         |
| `--page`             | Let mochi style the whole page: font, text size, background, and scrolling                                                                                                                                   |
| `--no-agents`        | Leave `AGENTS.md`, `CLAUDE.md`, and similar files alone                                                                                                                                                      |
| `--path <folder>`    | Set the component output directory inside the app                                                                                                                                                            |
| `--commit <commit>`  | Install source files from a particular Git revision; works with `update` too                                                                                                                                 |

For example, after the npm release:

```sh
npx @fang2hou/mochi@latest button --non-interactive --framework vite
npx @fang2hou/mochi@latest button --non-interactive --framework next-app
npx @fang2hou/mochi@latest button --non-interactive --framework next-pages
npx @fang2hou/mochi@latest button --non-interactive --force --css src/index.css
npx @fang2hou/mochi@latest button --copy-only
```

Use existing paths inside the app, not symbolic links. For deterministic wiring, pass `--css` to name the exact stylesheet, or `--force --entry` to name the exact script without guessing a stylesheet. Keep `--framework next-pages` with `--force` if you need both explicit paths and Pages Router CSS handling.

### 2. Check where setup loaded the styles

- **Without Tailwind:** Setup connects `parts-base.css` to the application entry or the global stylesheet you select. This stylesheet includes the tokens and shared rules.
- **With Tailwind v4:** Setup connects `tailwind.css` when the selected stylesheet imports `tailwindcss`. Make sure your app loads that stylesheet; setup does not add that link. The mochi sheet already includes the tokens and shared rules, so don't add a separate `parts-base.css` import.
- **With Next.js Pages Router:** Global CSS has to load through the custom App, not from individual source components. Setup moves the installed components' stylesheet imports into a managed `mochi-pages.css`, connects it through `_app` or your selected global stylesheet, and maintains it on update. If you use both routers, run setup for each root with the same component folder. Create a custom App yourself if the Pages Router has no `_app` yet.

If setup can't identify the browser entry, pass `--entry <file>`. If an earlier install put the import in a server-only file such as Bun's `src/index.ts`, move it to the browser entry or to a global stylesheet that the app loads. For example, in `src/frontend.tsx` with components in `src/ui`:

```tsx
import "./ui/parts-base.css";
```

For Next.js, load global styles through the root layout (`app/layout.tsx`) or the custom App (`pages/_app.tsx`). With `--page` and no Tailwind, setup imports `tokens.css` and `base.css` instead of `parts-base.css`.

### 3. Import and render the button

Put this in `src/App.tsx` if setup installed the component as `src/ui/button.tsx`:

```tsx
import { Button } from "./ui/button";

export default function App() {
  return <Button tone="primary">Save</Button>;
}
```

If your entry uses `import { App }`, keep `App` as a named export instead. In Next.js, put the import and JSX in your route page (for example, `app/page.tsx`). Adjust the import relative to the file you're editing, or use a configured source alias such as `@/ui/button` if `@/` points to `src/`. The import points to the copied file, not to an npm package named `mochi`.

Start your app and open the page. **Save** should have a filled background, padding, and rounded corners. If it looks like a browser-default button, check that the browser loads one of the shared stylesheets from step 2. For more examples, see the [Button preview](https://mochi.fang2hou.com/#/button).

- **Your page stays yours.** By default your page keeps its own font, text size, and scrolling. `--page` suits a new app: `base.css` sets `html` and `body` to `100%` height so panes scroll inside `ScrollArea`. Set height on your app root as well: `#root { height: 100%; }`.
- **Fonts.** Add `fonts` for Outfit, which covers Latin characters and digits in every language (50 KB across three weights). The font files are binary, so the command prints how to download them into `public/fonts`.
- **Japanese, Chinese, and Korean fonts** are separate items that include `fonts` automatically, so projects only add what they need: `fonts-ja` (M PLUS 1p, 3 MB in 360 unicode-range subsets), `fonts-zh` (IBM Plex Sans SC, 17 MB in 648), `fonts-zh-hant` (IBM Plex Sans TC, 13 MB in 618), and `fonts-ko` (LINE Seed KR, 2 MB in 188). Browsers only download the subsets used on screen. Without these items, text falls back to the OS system font.
- **Language attributes.** Set `lang` on `<html>` and on any inline span in another language (`<span lang="zh">李晓明</span>`) so font selection, line breaking, and spacing adapt automatically.
- **Built-in localization.** Component UI strings ship in Japanese, Simplified and Traditional Chinese, Korean, French, and English. Components read `<html lang>` by default, or `UiTextProvider` from `ui-text`, and every string can be overridden via props. `UiTextProvider` is required for server rendering because `<html lang>` is not available on the server; without it, the server sends English and switches to the page language only in the browser.
- **Next.js.** Files that need the browser start with `"use client";`. All others, such as `Card`, `Badge`, `Notice`, `Table`, and `Icon`, also render in Server Components.
- **Icons.** Components use outline icons from `lucide-react` by default. `Icon` also supports `lucide-extended-react` (`bun add lucide-extended-react`): filled icons for active toggle states (`pressedIcon` on `Toggle`) and duotone icons at `20px` and above for quiet display areas like `EmptyState`. AI-specific icons (`AgentIcon`, `SubAgentIcon`, `ThinkingIcon`, `VoiceIcon`) ship in the `agent-icons` item.

### Using with Tailwind v4

Every token has a utility that follows themes and light or dark mode, with editor completion: `bg-surface`, `text-text-2`, `border-border`, `rounded-card`, `shadow-floating`, `duration-press`. Tailwind's own names keep Tailwind's values: `text-sm` is `14px`, and mochi's sizes are named by role (`text-note`, `text-body`, `text-title`). All stylesheets declare Tailwind's cascade layer order, so utilities override component styles (`<Button className="w-48" />`).

See [the Tailwind page](skill/references/tailwind.md) for the full mapping, the `dark:` variant, and `cn()`.

### Using alongside stock shadcn/ui

The command keeps your `components.json` and puts mochi in a folder of its own beside your components, `components/mochi`. Add `shadcn-bridge` to map shadcn CSS variables (`--background`, `--primary`, `--border`, `--radius`, etc.) to mochi tokens, and import `shadcn-bridge.css` after your project's global stylesheet.

### Using the shadcn CLI

If your project already has a `components.json`, you can add mochi through the shadcn CLI. It uses `aliases.ui` for the destination. Review collisions before installing alongside stock shadcn components, which may use the same filenames.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/button fang2hou/mochi/parts-base
bunx --bun shadcn@latest list fang2hou/mochi
```

Unlike mochi setup, this does not connect shared CSS. In the browser entry, import `parts-base.css` from the same folder as `button.tsx` (step 2), then use the button as in step 3. If you'd rather apply mochi's page-wide styles, import `tokens.css` followed by `base.css` instead. For Tailwind v4 token utilities, add `fang2hou/mochi/tailwind` and import its `tailwind.css` in the Tailwind stylesheet instead of importing `parts-base.css` separately.

For the Next.js Pages Router, prefer mochi setup with `--framework next-pages`. Direct shadcn copies retain their local global CSS imports, which must be moved out of the component modules before using them in Pages routes. To adapt existing copies in place, pass their folder as `--path`.

The CLI can leave older shared files in place if you decline to overwrite them. Use mochi's `update` command to reconcile copies without discarding local changes. Appending `#<commit>` pins the requested registry item, not its dependencies; use setup's `--commit` to pin all the files together.

## Updating components

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz update --dry-run   # show what would change
bunx mochi@https://mochi.fang2hou.com/setup.tgz update
```

Files you have not changed are replaced, your own changes are merged with the new version, and shared files come and go as the components need them. What could not be merged is marked in the file with both versions and listed at the end. The command also shows [the changes](skill/references/changes.md) that need something from your own code, and it does all of this before it adds a new component to an existing setup.

`mochi.json` next to the components records the commit they came from. Copies from before that file existed, or added with the shadcn CLI, are recognized by comparing them with the history of this repository.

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
bunx mochi@https://mochi.fang2hou.com/setup.tgz theme-matcha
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

### Prepare and publish the CLI to npm

The npm package is separate from the private development package and the site's `setup.tgz` launcher. Its manifest is [`registry/setup/npm-package.json`](registry/setup/npm-package.json). To stage and inspect the bundle locally:

```sh
mise run package:npm
npm pack --dry-run --ignore-scripts ./dist/npm
```

Before the first release, have a maintainer verify that they control the `@fang2hou` scope, confirm that `@fang2hou/mochi@0.1.0` is available, and approve the packaged contents and compatibility checks. A public `npm view` lookup cannot prove scope ownership or distinguish an unpublished name from a private package. When authorized, sign in to the public npm registry with the scope-owning account, complete its two-factor authentication requirements, and publish with `npm publish ./dist/npm --access public`. Confirm the released version with `npm view @fang2hou/mochi@0.1.0`. No project task publishes to npm automatically.

## License

mochi is released under the [MIT License](LICENSE), excluding the mochi wordmark and third-party assets listed below.

## Third-party licenses

The preview bundles Outfit, M PLUS 1p, LINE Seed KR, and IBM Plex Sans under the SIL Open Font License (see `OFL.txt` in each subfolder of [preview/public/fonts](preview/public/fonts)). Outfit is instanced and subsetted, and M PLUS 1p and LINE Seed KR are subsetted, by [make-fonts.py](tooling/make-fonts.py), while IBM Plex Sans uses the official files unmodified. Licenses for npm packages bundled in the published site are listed at [licenses.md](https://mochi.fang2hou.com/licenses.md), and attributions for adapted code snippets appear in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). The two filled thumb icons in [thumb-icons.ts](registry/ui/thumb-icons.ts) come from `lucide-extended` under the ISC License, included inline so the license travels with the file.

The marks in the `payment-marks` and `point-marks` files of [registry/ui](registry/ui) are the marks of the brands in their own shapes, taken from the files listed in [THIRD_PARTY_NOTICES.md](preview/public/THIRD_PARTY_NOTICES.md). They are for examples, belong to the owners of the brands, are not covered by the MIT License, and imply no connection or endorsement. Replace them with the official files and follow each brand’s guidelines before going live.

The mochi wordmark outlines in [brand](brand), [tooling/brand.ts](tooling/brand.ts), and the preview site are derived from the Tokyo Matcha font by Khurasan Studio and are not covered by the MIT License. The font file itself is not distributed in this repository.
