# composer

Prompt input for an agent: auto-grows, accepts tools and pasted or dropped files, submits on Enter, and switches Send to Stop while running. `onQueue` enables `message-queue` while busy, `voice` and `row` slot in `dictation`, and `onTalk` starts a `voice-conversation` when empty.

Not for: a comment box or form field (`textarea`).

```sh
bunx --bun shadcn@latest add fang2hou/mochi/composer
```

Files: `composer.tsx`, `composer.css`. Comes with: `agent-icons`, `button`, `composer-keys`, `icon`, `part`, `presence`, `textarea`, `transcript`, `ui-text`, `use-file-drop`. npm: `lucide-react@^1.91.0`.

## Components

- `Composer`: `onSend: (value: string) => void`, `working?: boolean`, `onStop?: () => void`, `onQueue?: (value: string) => void`, `onTalk?: () => void`, `attachments?: ReactNode`, `onFiles?: (files: readonly File[]) => void`, `tools?: ReactNode`, `voice?: ReactNode`, `row?: ReactNode`, `uncertain?: string`, `sendable?: boolean`, `label?: string`, `sendLabel?: string`, `stopLabel?: string`, `queueLabel?: string`, `talkLabel?: string`, `dropLabel?: string`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `minRows?: number`, `maxRows?: number`, `header?: ReactNode`, `cover?: ReactNode`, `footer?: ReactNode`, `className?: string`, `style?: CSSProperties`, `inputClassName?: string`; plus the props of `<textarea>`
  - `onSend`: Enter or the button. Text of its own is cleared by the composer; with `value` the caller clears it.
  - `working`: The agent works: the button stops it, and Enter waits.
  - `onQueue`: What is written while the agent works, to be sent after its answer. With it the button sends, and stop stands beside it as long as there is text.
  - `onTalk`: Begins to talk with the agent. The button offers it as long as there is nothing to send.
  - `attachments`: An `AttachmentList` over the text.
  - `onFiles`: Files pasted into the text or dropped on the box. Without it the browser does what it always does.
  - `tools`: At the start of the row below: attach a file, a menu.
  - `voice`: Beside the send button, such as a `DictationButton`.
  - `row`: Takes the place of the whole row for a while, such as `Dictation`. The text is shown meanwhile, not written.
  - `uncertain`: Words that are still being recognised, after the text and quieter; with `row` only.
  - `sendable`: Says whether there is something to send when it is not the text, such as a file, or when a file is still on its way.
  - `minRows`: Grows with its text from `minRows` to `maxRows`, then scrolls.
  - `header`: Over the text, such as the files that go with it.
  - `cover`: Shown in the place of the text, line for line, while the field itself is `inert`.
  - `footer`: A row under the text for a count, a hint or buttons.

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
