# use-audio-level

How loud a `MediaStream` is, as the `level` of `dictation`, `audio-visualizer` and `voice-conversation`. It asks for no microphone; the app passes the stream.

```sh
npx shadcn@latest add fang2hou/mochi/use-audio-level
```

Files: `use-audio-level.ts`. Comes with: `voice-motion`.

Also exports: `useAudioLevel(stream: MediaStream | undefined): () => number`.

## Sample

```tsx
const level = useAudioLevel(stream);

<AudioVisualizer level={level} />;
```
