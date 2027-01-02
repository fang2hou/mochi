# recording

Displays a recording’s waveform, transcript, and time markers. During transcription, `heardMs` limits the displayed text and markers. The app supplies the transcript, including any unintelligible spans.

Not for: the voice of somebody speaking now (`audio-visualizer`), or reading an answer aloud (`read-aloud`).

```sh
npx @fang2hou/mochi@latest add recording
```

Files: `recording.tsx`, `recording.css`. Comes with: `button`, `glide`, `icon`, `part`, `recording-moments`, `scroll-area`, `time-format`, `ui-text`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `Recording`: plus the props of `<section>`
  - `label: string`: Which recording it is.
  - `durationMs: number`: How long the recording is, in milliseconds.
  - `position: number | (() => number)`: Where it plays, in milliseconds. A function is asked in every frame and renders nothing: `() => audio.currentTime * 1000`.
  - `playing?: boolean`: Says that it is playing, so that the button pauses it.
  - `onPlayingChange?: (playing: boolean) => void`: Called with `true` to play and `false` to pause; the app moves the sound.
  - `onSeek?: (at: number) => void`: Called with the place to go to, in milliseconds from the beginning.
  - `levels: readonly number[]`: How loud it is from 0 to 1, in even steps over the whole length, 60 to 120 of them.
  - `heardMs?: number`: How far it has been turned into text, in milliseconds. Without it all of it is.
  - `words?: readonly SaidWords[]`: What was said, each passage with its time. Nobody is named, for who speaks is not known.
  - `gaps?: readonly RecordingSpan[]`: The passages that could not be understood, each with its beginning and end.
  - `marks?: readonly RecordingMark[]`: The moments that count, each with its `id`, its time and its name.
  - `currentMark?: string`: The id of the moment that is chosen.
  - `onMark?: (id: string) => void`: Called with the id of the moment that was pressed.
  - `playLabel?: string`: Your own words for the button that plays.
  - `pauseLabel?: string`: Your own words for the button that pauses.
  - `positionLabel?: string`: Your own words for the slider for the place, for a screen reader.
  - `transcriptLabel?: string`: Your own words for the heading over what was said.
  - `lostText?: ReactNode`: Your own words for a passage that could not be understood.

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
