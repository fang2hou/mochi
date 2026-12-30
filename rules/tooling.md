# Tooling, setup, skill and publishing

Read before you touch `tooling/`, `registry/setup/`, `skill/`, `brand/`, a font, the design kit or the site that is published. A file that a command writes says so in [AGENTS.md](../AGENTS.md) and is never edited or merged by hand.

## The registry

- `registry.json` is worked out from the files: one item per file in `registry/ui`, its npm packages and its other items from the imports, title and group from the `meta` of the demo, the description from `tooling/parts.ts`. A component exports nothing extra for it.

## The setup

- `registry/setup/mochi.mjs` is the one command that adds parts to a project, connects them and keeps them up to date. It needs git, has no dependency and runs in Node and Bun alike. `library.ts` reads the repository, `update.ts` decides for each file whether it is added, replaced, merged, removed or left, and `install.ts` does it and writes `mochi.json` with the commit. Try a branch with `--from <folder of the repository>`.
- `mise run publish` puts it on the site as `setup.mjs`, beside `setup.tgz`, a package of `start.mjs` alone, which fetches and starts it (`tooling/setup-package.ts`): the runners keep a package they once fetched, so nothing that changes stands in it. The item `setup` brings `start.mjs` through the shadcn CLI.
- `mise run package:npm` stages the same bundled CLI under `dist/npm`, with the separate npm manifest in `registry/setup/npm-package.json`. It does not publish. The npm executable ships the installer itself, not the hosted starter.
- Its `check` (`check.ts`, with `name-rules.ts`, `inside-rules.ts` and `skill/scripts/source-rules.ts`) reads a project as `mise run check:design` reads this repository; `writeSetup` puts all of it into the one script. What the parts do among themselves for a reason stands in `part-excuses.ts`, which goes along, and what the preview does in `tooling/design-excuses.ts`. A rule must be right in a project that has a few parts only and an older version of them: a fault mended here stays excused there.
- `check --page <address>` (`look.ts`, `browser.ts`) measures a page in the Chrome that is there, with the functions `check:site` uses. Each rule is one function in `tooling/` that runs in the page and needs nothing around it, has a wrong and a right picture in `tooling/page-rules.test.ts`, and says only what is certain, for a false alarm has somebody mend what is right. `data-mochi-ok="why"` on an element excuses it and what is in it.
- The commands per agent live in `tooling/agent-setup.ts`, the form each package manager gives a command in `tooling/package-managers.ts`. On the site every command is written for the one manager that was chosen (`usePackageManager`). A command stands there only after it was run, and an agent only when its own documentation agrees.

## The skill

- `skill/` is the library as an Agent Skill. `references/catalogue.md`, `references/themes.md` and `references/parts/` are written by `mise run registry`; the other pages and `scripts/review.ts` by hand. The build puts the references beside the page as plain Markdown (`/parts/button.md`), and `/llms.txt`, which leads to them (`preview/agent-pages.ts`, `tooling/llms.ts`).
- The basics that every agent is told stand once, as `basics` in `registry/setup/mochi.mjs`: the note of the setup, `skill/SKILL.md` and `llms.txt` take them from there. A file that an agent reads in place of `AGENTS.md` gets a pointer to the note, never a copy.

## The checks

- `mise run check:site` opens each part in four of the languages and a whole screen in all (`tooling/site-visits.ts`). A fault that depends on time or movement counts once it shows again, alone. A new rule goes into a visit that is made anyway, and into the fewest languages and widths in which its fault can show.
- `tooling/behaviour.test.tsx` presses, types and follows the focus in cases that stand in `behaviour-page.tsx` and `held-page.tsx`, and `served-examples.test.ts` draws every example on a server.
- `mise run check` notes a tree that has passed without uncommitted changes in the common git folder (`tooling/passed-trees.ts`), and neither the hook nor a publish checks it again.

## Fonts and brand

- `fonts.css` (Outfit), `fonts-ja.css` (M PLUS 1p) and `fonts-ko.css` (LINE Seed KR) and their files are made by `mise run fonts:make` from pinned sources and checked in; the decisions are at the head of `tooling/make-fonts.py`. `fonts-zh.css` and `fonts-zh-hant.css` are written by `mise run fonts` from the official packages of IBM Plex, whose name is reserved, so its files stay as they are; their line is in `tooling/plex-fonts.ts`.
- `brand/` holds the letters of the name, outlines from the font Tokyo Matcha by Khurasan Studio, free for personal and commercial use; the font itself is neither here nor on the site. `mochi.vectorcraft` is the source, one artboard per ground, and the SVGs are its export: `vectorcraft-cli run --in brand/mochi.vectorcraft --cmd document.export --params '{"path":"brand/mochi.svg","range":"all","includeArtboardFill":false,"svg":{"decimals":2}}'`. `tooling/brand.ts` holds the paths of `mochi-letters.svg`; bring a change there by hand.

## The design kit

- `design/mochi.figcraft` is written by `mise run design-kit` from the tokens and the running parts. The generator is `tooling/design-kit/`, one description for each part in `parts/`, and its `README.md` says how to add one. Neither goes to a project or onto the site.

## Publishing

- The branch `gh-pages` is the built preview, served at https://mochi.fang2hou.com/, the output of `mise run publish`, and nobody edits it. A publish runs the whole check on the commit of `origin/main` unless its tree has passed. The build stands below any path, so what it loads has a relative address. A publish writes the domain of `brand.site` into `CNAME`, without which GitHub drops it.
- It keeps the files in `assets/` that it replaces, noted in `earlier-files.json`, for the tabs and caches that still ask for them: for two weeks at most, and only the latest builds that fit with the present one into the limit in `tooling/earlier-files.ts`. A page whose file is gone all the same loads the site anew once (`preview/src/page-code.tsx`).
