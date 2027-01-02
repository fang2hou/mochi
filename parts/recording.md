# recording

Displays a recording’s waveform, transcript, and time markers. During transcription, `heardMs` limits the displayed text and markers. The app supplies the transcript, including any unintelligible spans.

Not for: the voice of somebody speaking now (`audio-visualizer`), or reading an answer aloud (`read-aloud`).

```sh
npx @fang2hou/mochi@latest add recording
```

Files: `recording.tsx`, `recording.css`. Comes with: `button`, `glide`, `icon`, `part`, `recording-moments`, `scroll-area`, `time-format`, `ui-text`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `Recording`: plus the props of `<section>`
  - `label: string`: The title identifying the recording.
  - `durationMs: number`: The total duration of the recording, in milliseconds.
  - `position: number | (() => number)`: The current playback position, in milliseconds. Pass a function to sample on each animation frame without re-rendering, such as `() => audio.currentTime * 1000`.
  - `playing?: boolean`: Indicates active playback so the button switches to pause.
  - `onPlayingChange?: (playing: boolean) => void`: Called with `true` to play or `false` to pause so the app can control audio playback.
  - `onSeek?: (at: number) => void`: Called with the target playback position, in milliseconds from the start.
  - `levels: readonly number[]`: Normalized loudness values from 0 to 1, sampled evenly across the recording in 60 to 120 steps.
  - `heardMs?: number`: How much of the recording has been transcribed, in milliseconds. Defaults to the entire duration.
  - `words?: readonly SaidWords[]`: Transcribed segments with their timestamps. Speakers are not identified.
  - `gaps?: readonly RecordingSpan[]`: Unintelligible spans in the audio, each with a start and end time.
  - `marks?: readonly RecordingMark[]`: Key moments in the recording, each with an `id`, timestamp, and label.
  - `currentMark?: string`: The ID of the selected mark.
  - `onMark?: (id: string) => void`: Called with the ID of the clicked mark.
  - `playLabel?: string`: Overrides the default label of the play button.
  - `pauseLabel?: string`: Overrides the default label of the pause button.
  - `positionLabel?: string`: Overrides the default text for the playback position slider. Read by screen readers.
  - `transcriptLabel?: string`: Overrides the default text for the transcript heading.
  - `lostText?: ReactNode`: Overrides the default text for an unintelligible passage.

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
