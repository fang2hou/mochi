# voice-conversation

Live voice mode replacing the chat thread: a mochi that listens, thinks, and speaks, with subtitles, mute, interrupt, and end controls. Spoken turns stay in the thread as regular messages.

Not for: dictating one message (`dictation`) or a call with people.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz voice-conversation
```

Files: `voice-conversation.tsx`, `voice-conversation.css`. Comes with: `announcement`, `audio-visualizer`, `button`, `content-transition`, `glide`, `icon`, `part`, `presence`, `toggle`, `transcript`, `ui-text`, `use-joined-ref`, `use-takeover`, `voice-avatar`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `VoiceConversation`: `state: VoiceState`, `level?: Loudness`, `caption?: VoiceCaption`, `muted: boolean`, `onMutedChange: (muted: boolean) => void`, `onInterrupt: () => void`, `onEnd: () => void`, `face?: ReactNode`, `label?: string`, `muteLabel?: string`, `interruptLabel?: string`, `endLabel?: string`, `connectingText?: string`, `listeningText?: string`, `thinkingText?: string`, `speakingText?: string`, `mutedText?: string`; plus the props of `<section>`
  - `level`: The user's voice while it listens, the agent's while it speaks.
  - `caption`: One sentence or two at a time, for it is read while it is spoken.
  - `onInterrupt`: The user breaks in while it speaks. An app that hears them do so says it with `state` alone.
  - `onEnd`: Escape does the same.
  - `face`: Stands in the place of the mochi.

## Types

- `VoiceState`: `"connecting" | "listening" | "thinking" | "speaking"`
- `Loudness`: `number | (() => number)`
- `VoiceCaption`: `{ id: string; from: "user" | "agent"; text: string; rest?: string }`

## Sample

```tsx
import { VoiceConversation } from "./voice-conversation";

<VoiceConversation
  state="listening"
  level={0.5}
  muted={muted}
  onMutedChange={setMuted}
  onInterrupt={() => console.log("interrupt")}
  onEnd={() => console.log("end")}
  style={{ flex: "none", width: "100%", maxWidth: 640, height: 460 }}
/>;
```
