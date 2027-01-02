# suggestion

One-press prompt chips at the start of a chat or after a reply.

Not for: filters (`toggle`), commands (`menu`), or pending approvals (`approval`).

```sh
npx @fang2hou/mochi@latest add suggestion
```

Files: `suggestion.tsx`, `suggestion.css`. Comes with: `button`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SuggestionList`: plus the props of `<ul>`
  - `onSend?: (prompt: string) => void`: Called with the words when a suggestion is pressed; the same function as `onSend` of the `Composer`.
  - `disabled?: boolean`: Lets nothing be pressed, such as while the agent works.
  - `layout?: "wrap" | "grid"`: `grid` has equal columns, for the start of a conversation; `wrap` puts them one after the other, below an answer.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
- `Suggestion`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `icon?: LucideIcon`: The icon before the words.
  - `prompt?: string`: What is sent, where it is more than the button says.
  - `children: string`: The words on the button, which are also sent unless there is a `prompt`.
  - `className?: string`: Adds classes to its outermost element.

## Sample

```tsx
import { Suggestion, SuggestionList } from "./suggestion";

<SuggestionList disabled>
  <Suggestion>What if I miss the deadline?</Suggestion>
  <Suggestion>Who approves them?</Suggestion>
</SuggestionList>;
```
