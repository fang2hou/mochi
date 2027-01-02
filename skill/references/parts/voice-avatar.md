# voice-avatar

Standalone mochi avatar from `voice-conversation` at any size, rendered flat in two colors: white while listening or thinking, and glossy theme accent while speaking (honey in ink and gold).

Not for: a user avatar (`avatar`) or inline loading indicator (`spinner`).

```sh
npx @fang2hou/mochi@latest add voice-avatar
```

Files: `voice-avatar.tsx`, `voice-avatar.css`. Comes with: `glide`, `part`, `rest-unseen`, `soft-shape`, `voice-look`, `voice-motion`.

## Components

- `VoiceAvatar`: plus the props of `<div>`
  - `state: VoiceState`: What the agent is doing: `connecting`, `listening`, `thinking` or `speaking`.
  - `level?: Loudness`: How loud the voice is, from 0 to 1: the user's while it listens, its own while it speaks. A function is asked in every frame.
  - `muted?: boolean`: Closes its eyes, for it hears nothing, until it has something to say.
  - `paused?: boolean`: Holds it still, as a picture of itself, such as one among others to choose from.
  - `size?: number`: How wide it is, in pixels. Without it it takes the width from `--face-size`.

## Types

- `VoiceState`: `"connecting" | "listening" | "thinking" | "speaking"`
- `Loudness`: `number | (() => number)`

## Sample

```tsx
import { VoiceAvatar } from "./voice-avatar";

<VoiceAvatar state="listening" size={96} style={{ margin: "20px 28px" }} />;
```
