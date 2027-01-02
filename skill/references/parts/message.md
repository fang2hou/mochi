# message

One turn in an AI chat: user messages in a bubble at the trailing edge, full-width plain-text agent replies with attachments above and actions below, and a `streaming` state while generating.

Not for: multi-person group chat (`list`), a Markdown renderer, or a model client; pass rendered output as children.

```sh
npx @fang2hou/mochi@latest add message
```

Files: `message.tsx`, `message.css`. Comes with: `announcement`, `button`, `copy-button`, `feedback`, `icon`, `part`, `prose`, `rest-unseen`, `thumb-icons`, `toggle-icon`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Conversation`: plus the props of `<div>`
- `Message`: plus the props of `<article>`
  - `from: MessageFrom`: The message author: `user` aligns right on a filled bubble, and `agent` sits directly on the page.
  - `streaming?: boolean`: Indicates that the response is still streaming; screen readers announce it once complete.
  - `speaker?: string`: Overrides the default speaker name announced by screen readers.
  - `streamingLabel?: string`: Overrides the default text for the streaming status announced by screen readers.
- `MessageContent`: plus the props of `<div>`
- `MessageActions`: plus the props of `<div>`
- `MessageCopyButton`
  - `tone?: "plain" | "quiet"`: Background style: `quiet` always shows a subtle background, while `plain` shows one only on hover.
  - `labelled?: boolean`: Displays a visible text label next to the copy icon.
  - `label?: string`: Overrides the default label of the copy button.
  - `copyingLabel?: string`: Overrides the default text for the copying state.
  - `copiedLabel?: string`: Overrides the default text for the copied confirmation state.
  - `failedLabel?: string`: Overrides the default text for the copy failure state.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `text?: string | (() => string)`: Custom string or getter to copy. Defaults to copying the rendered message text.
- `MessageRetryButton`: plus the props of `IconButton`
  - `label?: string`: Overrides the default label of the regenerate button.
- `MessageRating`
  - `value: Rating | undefined`: The current rating: `good`, `bad`, or `undefined` when unrated.
  - `onValueChange: (value: Rating | undefined) => void`: Called with the selected rating, or `undefined` when clicking the active rating clears it.
  - `goodLabel?: string`: Overrides the default label of the good-answer button.
  - `badLabel?: string`: Overrides the default label of the bad-answer button.

## Types

- `MessageFrom`: `"user" | "agent"`
- `CopyButtonProps`: `{ text: string | (() => string); tone?: "plain" | "quiet"; labelled?: boolean; label?: string; copyingLabel?: string; copiedLabel?: string; failedLabel?: string; className?: string; style?: CSSProperties }`
- `Rating`: `"good" | "bad"`

## Sample

```tsx
import { Conversation, Message, MessageContent } from "./message";

<Conversation style={{ width: "100%", maxWidth: 640 }}>
  <Message from="user">
    <MessageContent>When are travel expense reports due?</MessageContent>
  </Message>
  <Message from="agent">
    <MessageContent>
      Submit them within ten days of returning. Photos of receipts are fine as
      long as the date and amount are legible. If you travel near month-end,
      submit before the monthly cutoff to get reimbursed on your next paycheck.
    </MessageContent>
  </Message>
</Conversation>;
```
