# Agent guide

mochi: React 19 components on Base UI (`@base-ui/react`) with plain CSS, distributed as a shadcn registry from this repository, `fang2hou/mochi`. The class prefix `ui-` and the folder `registry/ui` stay as they are. What makes the library worth having is the feel, so every part must carry it, and a part Base UI offers that is new here must look as if it had always been there.

This page holds for all work. The rest stands in `rules/`, one file per subject. Read those your change touches before you begin, and only those.

| Read                            | Before you…                                                                                         |
| ------------------------------- | --------------------------------------------------------------------------------------------------- |
| [parts](rules/parts.md)         | write or change a file in `registry/ui`, or add a part: files, API, server, what it costs           |
| [layout](rules/layout.md)       | lay out a row, a list, a card, a badge or a notice: centring, edges, icons, states                  |
| [shape](rules/shape.md)         | draw a box: corners, corners in corners, insets, a control inside another, surfaces, sizes          |
| [text](rules/text.md)           | change a font, a size, how text breaks, or what can be marked                                       |
| [colour](rules/colour.md)       | touch a colour, a token, a theme, a chart or the mark of a brand                                    |
| [motion](rules/motion.md)       | let something move, fade, open or answer a press                                                    |
| [selection](rules/selection.md) | change a list, a menu, tabs or segments, where a ground goes to what is chosen                      |
| [scrolling](rules/scrolling.md) | change what scrolls or stays in view, a sidebar or panels                                           |
| [agents](rules/agents.md)       | change a part for conversations, sources or voice, or one that draws time to scale                  |
| [preview](rules/preview.md)     | change a demo, an example screen, a tile of the opening page, a chat scene or the frame of the site |
| [languages](rules/languages.md) | write a text anybody sees, or add a language                                                        |
| [tooling](rules/tooling.md)     | touch the registry, the setup, the skill, a check, fonts, the brand, the design kit, CI, a release  |

## Commands

| Command                      | What it does                                                                                                                                      |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `mise run install`           | Install dependencies and turn on the pre-push hook                                                                                                |
| `mise run dev`               | The preview with hot reload; `PORT=…` chooses the port. `mise run serve` serves the built one                                                     |
| `mise run check:design`      | Names that stand for nothing, insides of other parts and values written by hand, with the right way; in a second, so after every change of styles |
| `mise run registry`          | Write `registry.json`, the screens of `registry/screens`, the catalogue of the skill, `parts-base.css` and `tailwind.css` from the files          |
| `mise run themes`            | Write `theme-<name>.css` from `tokens.css` and their decisions                                                                                    |
| `mise run perf`              | What the changed parts cost beside bare Base UI or HTML; `mise run perf <part>` for one                                                           |
| `mise run check:site <page>` | Build the preview and look at a page in Chrome in every language; without a name at all of them, with `--webkit` in Safari's engine               |
| `mise run rings`             | Give every control of the demos the focus at 1280 and 390 px and name rings that are cut or lie on an edge; `mise run rings <page>` for some      |
| `mise run check:examples`    | Compile all parts and the code of every example as in a new project                                                                               |
| `mise run check:texts`       | Name the texts a further language lacks                                                                                                           |
| `mise run links`             | Ask the docs of Base UI whether every section we link to is there; by hand, after a new version of Base UI                                        |
| `mise run check`             | All checks but `perf`, side by side, about two minutes; the hook of a push runs it                                                                |
| `mise run review <folder>`   | Look for breaches of the design in source                                                                                                         |
| `mise run fonts`             | Write the font sheets of IBM Plex and copy their files into the preview; `fonts:make` makes the other fonts anew                                  |
| `mise run design-kit`        | Build `design/mochi.figcraft`; with the name of a part a draft of it alone, which `mise run design-kit:check <part>` compares with the real one   |
| `mise run package:npm`       | Put the npm package into `dist/npm`; `mise run package:try` adds parts from it to a new Vite app and builds that                                  |
| `mise run publish`           | Check `main`, unless its tree has passed, then put it on the site; `--dry-run` does all but the push                                              |

Bun only, with mise for commands. No pnpm, npm, eslint, prettier, oxlint or biome. GitHub checks every pull request and `main` with `ci.yml`; the browsers are left to the hook of a push. Versions, tags and releases come from `release.yml` alone, which a pushed tag starts, and nobody pushes a tag unasked or publishes by hand ([tooling](rules/tooling.md#the-package)). A tool's defaults stand; an override needs a one-sentence reason in the pull request.

## Layout

- `registry/ui/`: one flat folder with every component, hook and helper, the tokens, the base and the fonts. `registry/screens/`: the whole screens as a project takes them, written from the demos. `registry/setup/`: the command that adds both to a project, published to npm as `@fang2hou/mochi`.
- `preview/`: the Vite app. `demos/` has one page per component, `scenes/` what its tile on the opening page shows, `purposes/` what each page is for, `texts/` the further languages, `src/` the frame.
- `tooling/`: generators and checks. `bench/`: a case of cost for each part. `skill/`: the library as an Agent Skill. `design/`: the kit for designers. `brand/`: the letters of the name.
- Written by a command, never by hand, and not merged but written again: `registry.json`, `registry/screens/`, `skill/references/catalogue.md`, `themes.md` and `parts/`, `parts-base.css`, `tailwind.css`, `theme-<name>.css`, the font sheets, `design/mochi.figcraft`, and the branch `gh-pages`.

## What holds everywhere

- Colours, radii, sizes, durations and layers come from `tokens.css`. Shared looks are classes of `base.css`, such as `ui-press`, `ui-hover-fade`, `ui-ink-box`: use the class, do not copy the rule.
- Emphasis is ink, gold is a light ground only, and nothing is told apart by its hue alone.
- Corners are squircles and never pills, and one inside another is parallel to it.
- Everything is laid out clearly from the top left or stands in the true middle by its ink, and never almost, at rest, hovered, chosen and open.
- Everything fades or moves, nothing is empty on the way, nothing shifts, and what is pressed stays where it is. `prefers-reduced-motion` is respected.
- No word passes over the edge of its box, and no name by which one knows a row is cut.
- What a project gives a part never takes something away from it. Keyboard, focus return, roles and names are as Base UI gives them, and IME composition never submits or closes anything.
- Light and dark, mouse and finger, Chrome and Safari, six languages: a change is right in all of them. Look at the picture itself where it can differ.

## Working rules

- Clean code, few comments (only a why that is not obvious), configuration files without comments. English in code, commits (Conventional Commits) and pull requests.
- Few small tests: of pure logic, and of what a part does when it is used. The whole of a check stays quick; one that says something wrong has somebody mend what is right.
- A rule goes into the file of its subject, once, and only where no check can say it. When a check says it, take the rule out.
- No names of companies, banks or providers but in the marks of brands, no secrets. Never commit renders or screenshots; `preview/public/share.jpg`, the picture of a shared link, is the one exception.
