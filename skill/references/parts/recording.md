# recording

Displays a recording’s waveform, transcript, and time markers. During transcription, `heardMs` limits the displayed text and markers. The app supplies the transcript, including any unintelligible spans.

Not for: the voice of somebody speaking now (`audio-visualizer`), or reading an answer aloud (`read-aloud`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz recording
```

Files: `recording.tsx`, `recording.css`. Comes with: `button`, `glide`, `icon`, `part`, `recording-moments`, `scroll-area`, `time-format`, `ui-text`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `Recording`: `label: string`, `durationMs: number`, `position: number | (() => number)`, `playing?: boolean`, `onPlayingChange?: (playing: boolean) => void`, `onSeek?: (at: number) => void`, `levels: readonly number[]`, `heardMs?: number`, `words?: readonly SaidWords[]`, `gaps?: readonly RecordingSpan[]`, `marks?: readonly RecordingMark[]`, `currentMark?: string`, `onMark?: (id: string) => void`, `playLabel?: string`, `pauseLabel?: string`, `positionLabel?: string`, `transcriptLabel?: string`, `lostText?: ReactNode`; plus the props of `<section>`
  - `label`: Which recording it is.
  - `durationMs`: All times are milliseconds from the beginning.
  - `position`: Where it plays. A function is asked once per frame while it plays and renders nothing: `() => audio.currentTime * 1000`.
  - `levels`: How loud it is, from 0 to 1, in even steps; 60 to 120 of them.
  - `heardMs`: How far it has been turned into text. All of it without a value.
  - `words`: What was said. Nobody is named: who speaks is not known.
  - `gaps`: What could not be understood.

## Types

- `SaidWords`: `{ start: number; text: string }`
- `RecordingSpan`: `{ start: number; end: number }`
- `RecordingMark`: `{ id: string; at: number; label: string }`

## Sample

```tsx
import { Recording } from "./recording";

<Recording
  style={{ width: 520 }}
  label="Call with the florist"
  durationMs={24_000}
  levels={levels}
  position={now}
  playing={playing}
  onPlayingChange={(plays) => goTo(now(), plays)}
  onSeek={(at) => goTo(at, playing)}
  words={[
    { start: 1000, text: "We need flowers for twelve tables." },
    { start: 9000, text: "Nothing that smells too strong, please." },
    { start: 17_000, text: "And everything needs to be there by four." },
  ]}
  marks={[
    { id: "tables", at: 1000, label: "Twelve tables" },
    { id: "smell", at: 9000, label: "No strong scents" },
    { id: "time", at: 17_000, label: "Delivery by 4:00 PM" },
  ]}
  currentMark={mark}
  onMark={(id) => {
    setMark(id);
    goTo({ tables: 1000, smell: 9000, time: 17_000 }[id] ?? 0, true);
  }}
/>;
```
