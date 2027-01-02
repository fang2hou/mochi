# Tooling, setup, skill and publishing

Read before you touch `tooling/`, `registry/setup/`, `skill/`, `brand/`, a font, the design kit, `.github/workflows/`, the package or the site that is published. A file that a command writes says so in [AGENTS.md](../AGENTS.md) and is never edited or merged by hand.

## The registry

- `registry.json` is worked out from the files: one item per file in `registry/ui`, its npm packages and its other items from the imports, title and group from the `meta` of the demo, the description from `tooling/parts.ts`. A component exports nothing extra for it.
- A whole screen is an item of its own (`registry:block`), with the parts it imports as its items. Its one file, `registry/screens/<name>.tsx`, is the first example of its demo in English, as the page gives it to copy (`tooling/screens.ts`): only the way to the parts differs, `@/registry/mochi/ui/`, which the shadcn CLI and our command both put right, and `"use client"` stands above. So a screen is changed in its demo alone, and `mise run registry --check` fails while the two differ. The chat has no demo and is not among them.

## The setup

- `registry/setup/mochi.mjs` is the one command that adds parts to a project, connects them and keeps them up to date. It has no dependency and runs in Node and Bun alike. `update.ts` decides for each file whether it is added, replaced, merged, removed or left, and `install.ts` does it and writes `mochi.json` with the version and the commit. Where the styles go in is found by `project.ts`, which asks only where the project leaves it open, and only in a terminal; everywhere else it says which option decides.
- An error is one line that says what is wrong and what to do (`Refusal`), never a stack; `DEBUG=1` shows it.
- The parts it brings lie beside it in the package (`packaged.ts`), and the version a project has comes from npm to compare. git is asked only where the package does not know a copy: one from before the package, one of the shadcn CLI, `--commit`, or `--from <folder of the repository>` to try a branch (`library.ts`). Merging what both sides have changed is git's as well.
- How the package is called and started stands in `command.ts` alone.
- A screen goes to `components/screens/<name>` and belongs to the app at once (`screens.ts`): neither `add` nor `update` writes one that is there. `mise run check:examples` adds one of each topic by the command and compiles them.
- The Pages Router of Next.js takes global sheets only through its `_app`: `pages-styles.ts` gathers them in `mochi-pages.css`.
- `mise run publish` keeps `setup.mjs` and `setup.tgz` on the site for those who started with them; nothing names them any more.
- Its `check` (`check.ts`, with `name-rules.ts`, `inside-rules.ts` and `skill/scripts/source-rules.ts`) reads a project as `mise run check:design` reads this repository; `writeSetup` puts all of it into the one script. What the parts do among themselves for a reason stands in `part-excuses.ts`, which goes along, and what the preview does in `tooling/design-excuses.ts`. A rule must be right in a project that has a few parts only and an older version of them: a fault mended here stays excused there.
- `check --page <address>` (`look.ts`, `browser.ts`) measures a page in the Chrome that is there, with the functions `check:site` uses. Each rule is one function in `tooling/` that runs in the page and needs nothing around it, has a wrong and a right picture in `tooling/page-rules.browser.test.ts`, and says only what is certain, for a false alarm has somebody mend what is right. `data-mochi-ok="why"` on an element excuses it and what is in it.
- The commands per agent live in `tooling/agent-setup.ts`, the form each package manager gives a command in `tooling/package-managers.ts`. On the site every command is written for the one manager that was chosen (`usePackageManager`). A command stands there only after it was run, and an agent only when its own documentation agrees.

## The package

- `tooling/setup-package.ts` puts it together: the command in one file, the sources of the parts in the places they have here, the catalogue, the page of changes and `npm-readme.md`. The version in `npm-package.json` is for trying it; a release brings its own.
- Before a change of the setup is pushed, `mise run package:try`; for one that touches a framework, the same by hand in a new project of that framework, from the packed file.
- A release is a tag on a commit of `main`, and nothing else starts one; the version comes from the tag, so no file is edited for it:

  ```sh
  git tag -m "mochi 0.0.2" v0.0.2 origin/main
  git push origin v0.0.2
  ```

- A tag such as `v0.0.2-alpha.1` publishes a test version, which npm keeps under its first word (`alpha`, `beta`, `rc`) and never under `latest`. One tries it with `npx @fang2hou/mochi@alpha add button`, or `@0.0.2-alpha.1` for exactly that one, and the commands it prints name its word too. A test version comes before the stable version of its number: after 0.0.1 comes 0.0.2-alpha.1, then 0.0.2. Write the number behind a dot: `alpha.10` sorts after `alpha.9`, `alpha-10` does not.
- `release.yml` refuses a tag that is no version, a commit that is not on `main`, a version npm has from another commit, and a stable one below the latest (`tooling/release.ts`; `mise run release plan <tag>` says beforehand what a tag here would do). It takes the checks of `main` where they have passed, publishes through trusted publishing, so that there is no token anywhere, waits until npm shows the version, writes the notes since the last stable version and tries what was published. One that stopped halfway is run again as it is. Only the job that publishes may ask for the identity, and only the one of the notes may write. Nobody runs `npm publish`.
- npm compares `repository.url` with the repository, the name of the workflow file and the environment `npm`: change one of them here, and the trust on npm has to be set anew.
- Actions are pinned by their commit, with the version behind it. What a workflow runs is a task of mise, so that it can be tried here.

## The skill

- `skill/` is the library as an Agent Skill. `references/catalogue.md`, `references/themes.md` and `references/parts/` are written by `mise run registry`; the other pages and `scripts/review.ts` by hand. The build puts the references beside the page as plain Markdown (`/parts/button.md`), and `/llms.txt`, which leads to them (`preview/agent-pages.ts`, `tooling/llms.ts`).
- Which part of Base UI a component passes on, its address in the docs and the few of its props that are shown come from our types and those of the installed package (`tooling/base-ui.ts`), for the props view and the skill alike. After a new version of Base UI, `mise run links`.
- The basics that every agent is told stand once, as `basics` in `registry/setup/mochi.mjs`: the note of the setup, `skill/SKILL.md` and `llms.txt` take them from there. A file that an agent reads in place of `AGENTS.md` gets a pointer to the note, never a copy.

## The checks

- `mise run check:site` opens each part in four of the languages and a whole screen in all (`tooling/site-visits.ts`). A fault that depends on time or movement counts once it shows again, alone. A new rule goes into a visit that is made anyway, and into the fewest languages and widths in which its fault can show.
- `tooling/behaviour.browser.test.tsx` presses, types and follows the focus in cases that stand in `behaviour-page.tsx` and `held-page.tsx`, and `served-examples.test.ts` draws every example on a server.
- A test that drives a browser is named `*.browser.test.ts` or `.tsx`, by which `ci.yml` leaves it out, and takes the browser from `tooling/browser-hooks.ts`, whose hooks have the time a busy machine needs.
- `mise run check` notes a tree that has passed without uncommitted changes in the common git folder (`tooling/passed-trees.ts`), and neither the hook nor a publish checks it again.

## Fonts and brand

- `fonts.css` (Outfit), `fonts-ja.css` (M PLUS 1p) and `fonts-ko.css` (LINE Seed KR) and their files are made by `mise run fonts:make` from pinned sources and checked in; the decisions are at the head of `tooling/make-fonts.py`. `fonts-zh.css` and `fonts-zh-hant.css` are written by `mise run fonts` from the official packages of IBM Plex, whose name is reserved, so its files stay as they are; their line is in `tooling/plex-fonts.ts`.
- `brand/` holds the letters of the name, outlines from the font Tokyo Matcha by Khurasan Studio, free for personal and commercial use; the font itself is neither here nor on the site. `mochi.vectorcraft` is the source, one artboard per ground, and the SVGs are its export: `vectorcraft-cli run --in brand/mochi.vectorcraft --cmd document.export --params '{"path":"brand/mochi.svg","range":"all","includeArtboardFill":false,"svg":{"decimals":2}}'`. `tooling/brand.ts` holds the paths of `mochi-letters.svg`; bring a change there by hand.

## The design kit

- `design/mochi.figcraft` is written by `mise run design-kit` from the tokens and the running parts. The generator is `tooling/design-kit/`, one description for each part in `parts/`, and its `README.md` says how to add one. Neither goes to a project or onto the site.

## Publishing

- The branch `gh-pages` is the built preview, served at https://mochi.fang2hou.com/, the output of `mise run publish`, and nobody edits it. A publish runs the whole check on the commit of `origin/main` unless its tree has passed. The build stands below any path, so what it loads has a relative address. A publish writes the domain of `brand.site` into `CNAME`, without which GitHub drops it.
- It keeps the files in `assets/` that it replaces, noted in `earlier-files.json`, for the tabs and caches that still ask for them: for two weeks at most, and only the latest builds that fit with the present one into the limit in `tooling/earlier-files.ts`. A page whose file is gone all the same loads the site anew once (`preview/src/page-code.tsx`).
