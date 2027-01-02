# code-changes

What an agent changes in a file, line by line, in one column or side by side: unchanged lines fold, each change has its reason above it, and the one in hand (`current`) has the buttons to accept it, keep the code, edit it or ask for another version. A change may have several places (`edits`) and its `earlier` attempts. Put it into a `ScrollArea`, which scrolls up and down; it scrolls sideways itself. `highlight` takes the highlighter of the app. `editsBetween` makes the edits from two versions of a file, `codeWith` the file with the changes taken.

Not for: code to read or copy (`code-block`), a list of changed files (`file-changes`), changes in running text (`proposed-change`), or writing code (an editor).

```sh
npx @fang2hou/mochi@latest add code-changes
```

Files: `code-changes.tsx`, `code-changes.css`. Comes with: `button`, `change-mark`, `code-lines`, `foot-in-view`, `glide`, `icon`, `locale`, `marked-text`, `part`, `presence`, `press`, `proposed-change`, `scroll-area`, `scroller-of`, `segmented-control`, `spinner`, `together`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `CodeChanges`: plus the props of `<div>`
  - `code: string`: The code as it was before any change.
  - `changes?: readonly CodeChange[]`: What an agent changed in it. Without changes the code is shown as it is, and lines that did not change are folded beside those that did.
  - `view?: "stacked" | "beside"`: `stacked` shows removed lines above the added ones, `beside` shows both versions side by side where there is room.
  - `wrap?: boolean`: Wraps long lines instead of scrolling them sideways.
  - `context?: number`: How many unchanged lines stay visible around a change.
  - `highlight?: (code: string) => readonly (readonly CodeToken[])[]`: Splits code into lines of tokens with a `kind`, using a highlighter of yours. Keep the function stable between renders.
  - `shownLines?: readonly [from: number, to: number] | undefined`: The first and last line to highlight and scroll to, counted in the code as it is now.
  - `current?: string | undefined`: The ID of the active change, whose buttons are shown.
  - `onCurrentChange?: (id: string | undefined) => void`: Called with the ID of the clicked change, or `undefined` when it closes.
  - `lit?: string | undefined`: The ID of the highlighted change, such as the one whose list row is hovered.
  - `onPoint?: (id: string | undefined) => void`: Called with the ID of the change under the pointer, or `undefined` when the pointer leaves.
  - `attempt?: number | undefined`: Which attempt of the active change is shown, counted from 0. Leave it out for the latest one; the earlier ones can only be read.
  - `onAttemptChange?: (attempt: number | undefined) => void`: Called with the chosen attempt, or `undefined` for the latest one.
  - `onTake?: (id: string, edits?: readonly CodeEdit[]) => void`: Called when a change is accepted, with its edits if the user rewrote them. Omit it to only compare.
  - `onLeave?: (id: string) => void`: Called when a change is rejected.
  - `onAskAgain?: (id: string, why: string) => void`: Called with the user's instructions when they ask for another version.
  - `onStep?: (id: string, attempt: number) => void`: Called with the ID of a change when its `step` is clicked, and with the attempt that is shown, counted from 0.
  - `showsKeys?: boolean`: Shows the `changeKeys` shortcuts in tooltips.
  - `label?: string`: Accessible name of the code, such as the file name.

## Types

- `CodeChange`: `{ id: string; state?: "open" | "taken" | "left"; working?: boolean; earlier?: readonly CodeAttempt[]; edits: readonly CodeEdit[]; reason?: ReactNode; step?: string; outcome?: ReactNode }`
- `CodeAttempt`: `{ edits: readonly CodeEdit[]; reason?: ReactNode; step?: string; outcome?: ReactNode }`
- `CodeEdit`: `{ line: number; remove: number; add: string }`
- `CodeToken`: `{ text: string; kind?: string | undefined }`

## Sample

```tsx
import { CodeChanges } from "./code-changes";

<CodeChanges
  label="price.ts"
  code={codeWith(code, [{ id: "down", edits: down }])}
  shownLines={[4, 5]}
  style={{ width: 640 }}
/>;
```
