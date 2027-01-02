# dictation

Voice-to-text input: a mic button beside Send (`DictationButton` in the `voice` slot of `composer`) and a listening bar that replaces the toolbar (`Dictation` in `row`), with audio level, timer, cancel, confirm, and empty-input errors. Pass interim words to `uncertain`.

Not for: live voice chat (`voice-conversation`) or audio capture; it neither requests a microphone nor recognizes speech.

```sh
npx @fang2hou/mochi@latest add dictation
```

Files: `dictation.tsx`, `dictation.css`. Comes with: `announcement`, `audio-visualizer`, `button`, `content-transition`, `elapsed-time`, `icon`, `part`, `text-morph`, `ui-text`, `use-joined-ref`, `use-takeover`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `DictationButton`: plus the props of `IconButton`
  - `label?: string`: Overrides the default label of the start dictation button.
- `Dictation`: plus the props of `<div>`
  - `phase: DictationPhase`: The current dictation state: `asking` for microphone access, `listening`, or stopped as `refused`, `silent`, or `broken`.
  - `level?: Loudness`: Voice volume from 0 to 1, or a getter polled on each animation frame without triggering React renders.
  - `since?: number`: When listening started, in milliseconds since the Unix epoch, used to drive the elapsed timer.
  - `onAccept: () => void`: Called when the dictated words are accepted into the input for editing and sending.
  - `onCancel: () => void`: Called when dictation is canceled via the button or Escape, leaving existing text unchanged.
  - `onRetry: () => void`: Called when the retry button is pressed to start listening again after stopping.
  - `hasText?: boolean`: Indicates that dictated words are available so they can still be kept if dictation breaks off.
  - `label?: string`: Overrides the default accessible name.
  - `cancelLabel?: string`: Overrides the default label of the discard button.
  - `acceptLabel?: string`: Overrides the default label of the accept button.
  - `retryLabel?: string`: Overrides the default label of the retry button.
  - `askingText?: string`: Overrides the default text for the status line while requesting microphone access.
  - `refusedText?: string`: Overrides the default text for the status line when microphone access was denied.
  - `silentText?: string`: Overrides the default text for the status line when no speech was heard.
  - `brokenText?: string`: Overrides the default text for the status line when the connection dropped.

## Types

- `DictationPhase`: `"asking" | "listening" | "refused" | "silent" | "broken"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { DictationButton } from "./dictation";

<DictationButton onClick={() => setOpen(true)} />;
```
