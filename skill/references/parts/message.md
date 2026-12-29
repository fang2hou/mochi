# message

One turn in an AI chat: user messages in a bubble at the trailing edge, full-width plain-text agent replies with attachments above and actions below, and a `streaming` state while generating.

Not for: multi-person group chat (`list`), a Markdown renderer, or a model client; pass rendered output as children.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz message
```

Files: `message.tsx`, `message.css`. Comes with: `announcement`, `button`, `copy-button`, `feedback`, `icon`, `part`, `prose`, `rest-unseen`, `thumb-icons`, `toggle-icon`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Conversation`: plus the props of `<div>`
- `Message`: `from: MessageFrom`, `streaming?: boolean`, `speaker?: string`, `streamingLabel?: string`; plus the props of `<article>`
  - `streaming`: The answer is on its way. It is read out once it is whole, not letter by letter.
  - `speaker`: Who speaks, for a screen reader.
- `MessageContent`: plus the props of `<div>`
- `MessageActions`: plus the props of `<div>`
- `MessageCopyButton`: `tone?: "plain" | "quiet"`, `labelled?: boolean`, `label?: string`, `copyingLabel?: string`, `copiedLabel?: string`, `failedLabel?: string`, `className?: string`, `style?: CSSProperties`, `text?: CopyButtonProps["text"]`
  - `labelled`: Shows the word beside the icon.
  - `text`: Without it the words of the message are copied as they stand.
- `MessageRetryButton`: `label?: string`; plus the props of Base UI `IconButton`
- `MessageRating`: `value: Rating | undefined`, `onValueChange: (value: Rating | undefined) => void`, `goodLabel?: string`, `badLabel?: string`
  - `onValueChange`: A second press takes the rating back.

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
