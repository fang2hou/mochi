# composer

Prompt input for an agent: auto-grows, accepts tools and pasted or dropped files, submits on Enter, and switches Send to Stop while running. `onQueue` enables `message-queue` while busy, `voice` and `row` slot in `dictation`, and `onTalk` starts a `voice-conversation` when empty.

Not for: a comment box or form field (`textarea`).

```sh
npx @fang2hou/mochi@latest add composer
```

Files: `composer.tsx`, `composer.css`. Comes with: `agent-icons`, `button`, `composer-keys`, `icon`, `part`, `presence`, `textarea`, `transcript`, `ui-text`, `use-file-drop`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Composer`: plus the props of `<textarea>`
  - `onSend: (value: string) => void`: Called with the message text on Enter or send button press; clear controlled `value` in your handler.
  - `working?: boolean`: Indicates the agent is generating: switches the primary button to stop and disables Enter submission.
  - `onStop?: () => void`: Called when the stop button is pressed while `working` is `true`.
  - `onQueue?: (value: string) => void`: Called with a follow-up message submitted while the agent works to queue it next. Omit it to disable sending while busy.
  - `onTalk?: () => void`: Called to start live voice mode, shown on the action button whenever the input is empty.
  - `attachments?: ReactNode`: Content rendered above the text input, such as an `AttachmentList`.
  - `onFiles?: (files: readonly File[]) => void`: Called with files pasted or dropped onto the composer. By default, standard browser paste and drop behavior applies.
  - `tools?: ReactNode`: Controls placed at the start of the bottom toolbar, such as an attachment button or model menu.
  - `voice?: ReactNode`: Voice control placed beside the send button, such as a `DictationButton`.
  - `row?: ReactNode`: Temporarily replaces the bottom toolbar row (for example with `Dictation`), making the text read-only.
  - `uncertain?: string`: In-progress speech recognition transcript rendered in a muted style after committed text; active only when `row` is set.
  - `sendable?: boolean`: Overrides whether submission is enabled when text alone cannot tell, such as with attachments or pending uploads.
  - `label?: string`: Overrides the default accessible name.
  - `sendLabel?: string`: Overrides the default label of the send button.
  - `stopLabel?: string`: Overrides the default label of the stop button.
  - `queueLabel?: string`: Overrides the default label of the queue message button.
  - `talkLabel?: string`: Overrides the default label of the voice conversation button.
  - `dropLabel?: string`: Overrides the default text for the dropzone overlay while dragging files over the composer.
  - `value?: string`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `minRows?: number`: Minimum height in text lines, auto-expanding with input up to `maxRows`.
  - `maxRows?: number`: Maximum height in text lines before the input scrolls internally.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `inputClassName?: string`: Adds CSS classes to the inner text input element.

## Sample

```tsx
import { Composer } from "./composer";

<Composer
  maxRows={5}
  defaultValue={
    "I’m prepping for next week’s sales meeting.\nCan you total last month’s sales by region and compare them to the same month last year?\nThe North had two huge contracts, so I’d like to see the numbers without those too.\nEverything needs to fit on a one-page table in thousands.\nAlso, what are three questions our director will likely ask, with a quick answer for each?"
  }
  onSend={(text) => console.log(text)}
/>;
```
