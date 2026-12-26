# voice-avatar

The mochi of a `voice-conversation` alone, at any size, drawn flat in two colours: white it listens or thinks, in the highlight of the theme and with a gloss it speaks, honey in ink and gold.

Not for: an avatar in a list (`avatar`), a sign of work in a line (`spinner`).

```sh
npx shadcn@latest add fang2hou/mochi/voice-avatar
```

Files: `voice-avatar.tsx`, `voice-avatar.css`. Comes with: `glide`, `part`, `soft-shape`, `voice-look`, `voice-motion`.

## Components

- `VoiceAvatar`: `state: VoiceState`, `level?: Loudness`, `muted?: boolean`, `paused?: boolean`, `size?: number`; plus the props of `<div>`
  - `level`: The user's voice while it listens, its own while it speaks.
  - `muted`: It hears nothing: the eyes are closed until it has something to say.
  - `paused`: A picture of itself, such as one among others to choose from: it does not breathe, blink or follow a voice.
  - `size`: How wide it is, in pixels; without it as wide as `--face-size`.

## Types

- `VoiceState`: `"connecting" | "listening" | "thinking" | "speaking"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { VoiceAvatar } from "./voice-avatar";

<VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />;
```
