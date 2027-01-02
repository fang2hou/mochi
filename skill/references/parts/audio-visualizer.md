# audio-visualizer

Voice level shown as a row of bars; stays still in silence and renders as a plain bar when reduced motion is enabled.

Not for: a ratio or quota (`meter`), or a static recording waveform.

```sh
npx @fang2hou/mochi@latest add audio-visualizer
```

Files: `audio-visualizer.tsx`, `audio-visualizer.css`. Comes with: `glide`, `part`, `seen`, `use-joined-ref`, `voice-motion`.

## Components

- `AudioVisualizer`: plus the props of `<span>`
  - `level: Loudness`: How loud the voice is, from 0 to 1. A function is asked in every frame and renders nothing.

## Types

- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { AudioVisualizer } from "./audio-visualizer";

<AudioVisualizer level={0.6} style={{ width: 160 }} />;
```
