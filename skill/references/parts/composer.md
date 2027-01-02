# composer

Prompt input for an agent: auto-grows, accepts tools and pasted or dropped files, submits on Enter, and switches Send to Stop while running. `onQueue` enables `message-queue` while busy, `voice` and `row` slot in `dictation`, and `onTalk` starts a `voice-conversation` when empty.

Not for: a comment box or form field (`textarea`).

```sh
npx @fang2hou/mochi@latest add composer
```

Files: `composer.tsx`, `composer.css`. Comes with: `agent-icons`, `button`, `composer-keys`, `icon`, `part`, `presence`, `textarea`, `transcript`, `ui-text`, `use-file-drop`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Composer`: plus the props of `<textarea>`
  - `onSend: (value: string) => void`: Called with the text on Enter or by the button. With `value` the app empties the field itself.
  - `working?: boolean`: Says that the agent is working: the button stops it, and Enter waits.
  - `onStop?: () => void`: Called by the button that stops the agent while it is `working`.
  - `onQueue?: (value: string) => void`: Called with what is written while the agent works, to be sent after its answer. Without it nothing can be sent meanwhile.
  - `onTalk?: () => void`: Called to begin a spoken conversation. The button offers it as long as there is nothing to send.
  - `attachments?: ReactNode`: Over the text, such as an `AttachmentList`.
  - `onFiles?: (files: readonly File[]) => void`: Called with files that are pasted into the text or dropped on the box. Without it the browser does what it always does.
  - `tools?: ReactNode`: At the start of the row below the text, such as a button to attach a file or a menu.
  - `voice?: ReactNode`: Beside the send button, such as a `DictationButton`.
  - `row?: ReactNode`: Takes the place of the whole row for a while, such as `Dictation`. The text is then shown and cannot be written.
  - `uncertain?: string`: Words that are still being recognised, quieter and after the text. Only with `row`.
  - `sendable?: boolean`: Says whether there is something to send, where the text alone does not tell, such as a file or one still on its way.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `sendLabel?: string`: Your own words for the button that sends.
  - `stopLabel?: string`: Your own words for the button that stops the agent.
  - `queueLabel?: string`: Your own words for the button that puts the text into the queue.
  - `talkLabel?: string`: Your own words for the button that begins to talk.
  - `dropLabel?: string`: Your own words for the hint while a file is held over the box.
  - `value?: string`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `minRows?: number`: The least height in lines. It grows with its text up to `maxRows`.
  - `maxRows?: number`: The greatest height in lines; after that the text scrolls.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `inputClassName?: string`: Adds classes to the text in the field.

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
