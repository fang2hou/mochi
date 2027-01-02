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
  - `from: MessageFrom`: Who wrote it: `user` stands at the right on a ground, `agent` on the page itself.
  - `streaming?: boolean`: Says that the answer is on its way. A screen reader hears it once it is whole.
  - `speaker?: string`: Who speaks, for a screen reader, in place of the built-in name.
  - `streamingLabel?: string`: Your own words for the state while the answer is written, for a screen reader.
- `MessageContent`: plus the props of `<div>`
- `MessageActions`: plus the props of `<div>`
- `MessageCopyButton`
  - `tone?: "plain" | "quiet"`: `quiet` gives the button a ground of its own, `plain` shows it only under the pointer.
  - `labelled?: boolean`: Shows the word beside the icon.
  - `label?: string`: Your own words for the button that copies.
  - `copyingLabel?: string`: Your own words for the state while it copies.
  - `copiedLabel?: string`: Your own words for the state once it is copied.
  - `failedLabel?: string`: Your own words for the state when it could not be copied.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `text?: string | (() => string)`: What is copied. Without it the words of the message are copied as they stand.
- `MessageRetryButton`: plus the props of `IconButton`
  - `label?: string`: Your own words for the button that asks for another answer.
- `MessageRating`
  - `value: Rating | undefined`: The rating that was given: `good`, `bad`, or `undefined` for none.
  - `onValueChange: (value: Rating | undefined) => void`: Called with the rating, or with `undefined` when a second press takes it back.
  - `goodLabel?: string`: Your own words for the button for a good answer.
  - `badLabel?: string`: Your own words for the button for a bad answer.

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
