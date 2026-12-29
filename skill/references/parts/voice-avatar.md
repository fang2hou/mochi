# voice-avatar

Standalone mochi avatar from `voice-conversation` at any size, rendered flat in two colors: white while listening or thinking, and glossy theme accent while speaking (honey in ink and gold).

Not for: a user avatar (`avatar`) or inline loading indicator (`spinner`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz voice-avatar
```

Files: `voice-avatar.tsx`, `voice-avatar.css`. Comes with: `glide`, `part`, `rest-unseen`, `soft-shape`, `voice-look`, `voice-motion`.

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
