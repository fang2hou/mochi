# Parts

Read before you write or change a file in `registry/ui`. Names, imports, the first line of a sheet and of a client file, hover, press and scrolling are read by `mise run registry` and `mise run check:design`, which say what is right.

## Files

- `<name>.tsx` or `.ts` with its styles in `<name>.css` beside it, imported by itself. Imports stay inside the folder, without extension, so the files work wherever a project puts them.
- `"use client"` stands in a file that uses hooks, context, Motion or Base UI, or calls a function of such a file, and in no other. One that takes only types or `useId` goes without, unless it hands a function to an element.
- A component knows no app, route or domain word.
- A part that goes into another keeps its file, thin, with every export marked `/** @deprecated Use … */` and mapped to the new one where a few lines do. By that mark `mise run registry` takes it for a former name: no page, no catalogue, a row in the table of `skill/references/change.md`, and no use of it in here. Its address goes into `sharedPages` of the preview.
- `parts-base.css` and `tailwind.css` are written by `mise run registry`. The first says to the parts what `base.css` says to the page, by `partsBase` in `tooling/tailwind.ts`; a change in the base layer asks for one there. A part that names no font size of its own stands in `sizedByThePage`, or it takes the size of a foreign page.

## Styles

- Component rules are in `@layer components`. The layers are those of Tailwind v4, so its utilities override us, and in a project without it plain rules do.
- Classes are `ui-button`, `ui-button--primary`, `ui-button__label`. States come from data attributes, Base UI's where it has them.
- Colours, radii, sizes, durations and layers come from `tokens.css`. A value one component needs alone is a local variable in its sheet. Token names do not change, and a name that Tailwind or shadcn has is not taken for something else; `bun tooling/rename-tokens.ts` brings work from before up to the names of today.
- Shared helpers are classes of `base.css`; use them and do not copy their rule: `ui-hover-fade`, `ui-press`, `ui-touch`, `ui-neighbour`, `ui-bold-room`, `ui-ink-box`, `ui-line-sign`, `ui-label`, `ui-tabular`, `ui-surface`, `ui-lined`, `ui-encloses`, `ui-spoken`, `ui-typed`, `ui-chrome`, `ui-word`, `ui-content`, `ui-beside-words`, `ui-under-words`, `ui-shortened`, `ui-button-row`.
- What opens in a portal from a part takes its side and its theme through `usePopupSide`; dialogs, drawers and toasts take those of the page.

## API

- Where Base UI has parts, offer composable parts in the manner of shadcn (`Dialog`, `DialogContent`, `DialogTitle`, …) that pass on `className`, `ref`, `render` and the other props. Strict types, `readonly` props.
- What a project gives a part never takes something away from it: its handler is called first, and the part does its own unless `defaultPrevented` says no; its ref stands beside the one of the part by `useJoinedRef`, which also keeps its clean-up. A field hands its `ref` to the input.
- Text a component brings comes through `useUiText({ ja, zh, "zh-Hant", ko, fr, en }, { key: prop })`, each written natively and each replaceable by a prop.
- Every prop has its explanation beside it, as `/** … */`: one sentence, two at most, on what it does for whoever uses the part, what its values mean and its unit. It shows in editors, on the props tab and in the skill; a note for maintainers stays `//`. Where the meaning is the same, so are the words.
- A part with a value has `value`, `defaultValue` and `onValueChange` (`checked` where it is one box), and `name`, `required`, `disabled` and `invalid` beside them. It takes the value from `useFormValue`, or from `useFormChoice` for one of several, which also hear the reset of the form; a part without a control of its own in Base UI stands in `FormValue`, which ties it to its `Field`. A new one gets its row in `tooling/form-parts.browser.test.tsx`. A former name stays as a prop marked `@deprecated`.
- Keyboard, focus return, roles and names are as Base UI gives them. IME composition never submits or closes anything (`isComposing`). A promise a part makes gets a case in `tooling/behaviour.browser.test.tsx`, in the table where parts share it.
- A field that is never a login but that a password manager could take for one, such as a gift code or a member number, spreads `noLogin` before the props of the app. No field that hides what is typed has the type `password` unless it asks for a password.
- A change that breaks code of a project adds one line to `skill/references/changes.md`, with its date and the parts.

## On a server

- It knows neither the language of the page nor the day and the zone of the reader. Without `UiTextProvider` it writes English, and what depends on the day waits for the browser.
- A part that writes a moment takes the zone from `useTimeZone`, with `timeZone` as an optional prop, and marks the place with `ui-local-time` and `data-waits`: it keeps its room and comes up once the page is taken over. A `TextMorph` there gets `key={String(waits)}`, or its figures would run from one zone to the other.

## What it costs

- `mise run perf` when behaviour or styles have changed, not for texts, pages or documents. It measures the parts changed against `origin/main` and holds those that import them to their limits. `--all` takes about two minutes, and `--pages` lets the largest pages come to rest: no layout, no new style and nothing that moves out of view.
- `bench/` has a case for each part: the same thing with ours and bare, one prop that changes and one action. Times are for comparing, on this machine and today; the counts have a limit in `bench/accepted.json`, with a fifth of room.
- Over a limit, look first for what has been added and take it out. Where the part needs it, `--accept` writes the new value, and the pull request says why. Accept it too when a part has become clearly cheaper, or the room is used up unseen.

## A new one

1. `registry/ui/<name>.tsx` and `<name>.css`, made of the neighbours. It must look as if it had always been there: read [layout](layout.md), [shape](shape.md) and [motion](motion.md).
2. `preview/demos/<name>.tsx`, its purpose in `preview/purposes/` and its scene: [preview](preview.md).
3. Look at it, light and dark: at rest, hover, pressed, focus, open, disabled, and the motion both ways.
4. Its purpose, and what it is not for, in `tooling/parts.ts`.
5. Its case in `bench/`, then `mise run perf <name> --accept`. A new npm package goes into `package.json`.
6. Its description in the design kit, `tooling/design-kit/README.md`.
7. `mise run registry`.
