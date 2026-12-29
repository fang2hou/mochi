# dictation

Voice-to-text input: a mic button beside Send (`DictationButton` in the `voice` slot of `composer`) and a listening bar that replaces the toolbar (`Dictation` in `row`), with audio level, timer, cancel, confirm, and empty-input errors. Pass interim words to `uncertain`.

Not for: live voice chat (`voice-conversation`) or audio capture; it neither requests a microphone nor recognizes speech.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz dictation
```

Files: `dictation.tsx`, `dictation.css`. Comes with: `announcement`, `audio-visualizer`, `button`, `content-transition`, `elapsed-time`, `icon`, `part`, `text-morph`, `ui-text`, `use-joined-ref`, `use-takeover`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `DictationButton`: `label?: string`; plus the props of Base UI `IconButton`
- `Dictation`: `phase: DictationPhase`, `level?: Loudness`, `since?: number`, `onAccept: () => void`, `onCancel: () => void`, `onRetry: () => void`, `hasText?: boolean`, `label?: string`, `cancelLabel?: string`, `acceptLabel?: string`, `retryLabel?: string`, `askingText?: string`, `refusedText?: string`, `silentText?: string`, `brokenText?: string`; plus the props of `<div>`
  - `since`: When it began to listen; the clock runs from here.
  - `onAccept`: Keeps the words, to be changed and sent.
  - `onCancel`: Leaves the text as it was before. Escape does the same.
  - `hasText`: Words have come, so that they can be kept although it broke off.

## Types

- `DictationPhase`: `"asking" | "listening" | "refused" | "silent" | "broken"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { DictationButton } from "./dictation";

<DictationButton onClick={() => setOpen(true)} />;
```
