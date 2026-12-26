# audio-visualizer

A voice as a row of lines, still while nobody speaks; a plain bar under reduced motion.

Not for: a share of something (`meter`), the picture of a recording.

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
