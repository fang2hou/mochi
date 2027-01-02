# dictation

Voice-to-text input: a mic button beside Send (`DictationButton` in the `voice` slot of `composer`) and a listening bar that replaces the toolbar (`Dictation` in `row`), with audio level, timer, cancel, confirm, and empty-input errors. Pass interim words to `uncertain`.

Not for: live voice chat (`voice-conversation`) or audio capture; it neither requests a microphone nor recognizes speech.

```sh
npx @fang2hou/mochi@latest add dictation
```

Files: `dictation.tsx`, `dictation.css`. Comes with: `announcement`, `audio-visualizer`, `button`, `content-transition`, `elapsed-time`, `icon`, `part`, `text-morph`, `ui-text`, `use-joined-ref`, `use-takeover`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `DictationButton`: plus the props of `IconButton`
  - `label?: string`: Your own words for the button that starts to listen.
- `Dictation`: plus the props of `<div>`
  - `phase: DictationPhase`: Where it is: `asking` for the microphone, `listening`, or stopped because it was `refused`, `silent` or `broken`.
  - `level?: Loudness`: How loud the voice is, from 0 to 1. A function is asked in every frame and renders nothing.
  - `since?: number`: When it began to listen, in milliseconds since 1970; the clock runs from here.
  - `onAccept: () => void`: Called when the words are to be kept in the text, where they can be changed and sent.
  - `onCancel: () => void`: Called when the text is to be left as it was before, by the button or by Escape.
  - `onRetry: () => void`: Called by the button that begins to listen again after it has stopped.
  - `hasText?: boolean`: Says that words have come, so that they can be kept although it broke off.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `cancelLabel?: string`: Your own words for the button that gives the words up.
  - `acceptLabel?: string`: Your own words for the button that keeps the words.
  - `retryLabel?: string`: Your own words for the button that tries again.
  - `askingText?: string`: Your own words for the line while it asks for the microphone.
  - `refusedText?: string`: Your own words for the line when the microphone was refused.
  - `silentText?: string`: Your own words for the line when nothing was heard.
  - `brokenText?: string`: Your own words for the line when the connection broke off.

## Types

- `DictationPhase`: `"asking" | "listening" | "refused" | "silent" | "broken"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { DictationButton } from "./dictation";

<DictationButton onClick={() => setOpen(true)} />;
```
