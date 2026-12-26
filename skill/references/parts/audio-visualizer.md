# audio-visualizer

Voice level as a row of bars, still in silence and a plain bar under reduced motion.

Not for: a ratio or quota (`meter`), or a static recording waveform.

```sh
npx shadcn@latest add fang2hou/mochi/audio-visualizer
```

Files: `audio-visualizer.tsx`, `audio-visualizer.css`. Comes with: `glide`, `part`, `voice-motion`.

## Components

- `AudioVisualizer`: `level: Loudness`; plus the props of `<span>`

## Types

- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { AudioVisualizer } from "./audio-visualizer";

<AudioVisualizer level={0.6} style={{ width: 160 }} />;
```
