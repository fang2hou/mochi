# suggestion

One-press prompt chips at the start of a chat or after a reply.

Not for: filters (`toggle`), commands (`menu`), or pending approvals (`approval`).

```sh
npx @fang2hou/mochi@latest add suggestion
```

Files: `suggestion.tsx`, `suggestion.css`. Comes with: `button`, `icon`, `part`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SuggestionList`: plus the props of `<ul>`
  - `onSend?: (prompt: string) => void`: Called with the prompt string when a suggestion is clicked; matches `onSend` on `Composer`.
  - `disabled?: boolean`: Disables all suggestions, such as while the agent is responding.
  - `layout?: "wrap" | "grid"`: Layout mode: `grid` arranges equal columns for starting a chat, while `wrap` flows items inline below a reply.
  - `label?: string`: Overrides the default accessible name.
- `Suggestion`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `icon?: LucideIcon`: Leading icon shown before the label.
  - `prompt?: string`: The full prompt sent on click when it differs from the button label.
  - `children: string`: The button label, which is also sent as the prompt unless `prompt` is set.
  - `className?: string`: Adds CSS classes to the root element.

## Sample

```tsx
import { Suggestion, SuggestionList } from "./suggestion";

<SuggestionList disabled>
  <Suggestion>What if I miss the deadline?</Suggestion>
  <Suggestion>Who approves them?</Suggestion>
</SuggestionList>;
```
