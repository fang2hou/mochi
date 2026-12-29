# use-audio-level

Reads `MediaStream` volume for `level` in `dictation`, `audio-visualizer`, and `voice-conversation`. Expects an app-provided stream; requests no mic.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz use-audio-level
```

Files: `use-audio-level.ts`. Comes with: `voice-motion`.

Also exports: `useAudioLevel(stream: MediaStream | undefined): () => number`.

## Sample

```tsx
const level = useAudioLevel(stream);

<AudioVisualizer level={level} />;
```
