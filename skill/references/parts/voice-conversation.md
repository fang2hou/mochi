# voice-conversation

Live voice mode replacing the chat thread: a mochi that listens, thinks, and speaks, with subtitles, mute, interrupt, and end controls. Spoken turns stay in the thread as regular messages.

Not for: dictating one message (`dictation`) or a call with people.

```sh
npx @fang2hou/mochi@latest add voice-conversation
```

Files: `voice-conversation.tsx`, `voice-conversation.css`. Comes with: `announcement`, `audio-visualizer`, `button`, `content-transition`, `glide`, `icon`, `part`, `presence`, `toggle`, `transcript`, `ui-text`, `use-joined-ref`, `use-takeover`, `voice-avatar`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `VoiceConversation`: plus the props of `<section>`
  - `state: VoiceState`: The agent's current voice activity: `connecting`, `listening`, `thinking`, or `speaking`.
  - `level?: Loudness`: Voice loudness from 0 to 1 (tracking the user while listening and the agent while speaking) or a function sampled every frame.
  - `caption?: VoiceCaption`: Live caption text and speaker, kept to one or two sentences at a time to match spoken pacing.
  - `muted: boolean`: Mutes the microphone.
  - `onMutedChange: (muted: boolean) => void`: Called with the updated mute state when the microphone is toggled.
  - `onInterrupt: () => void`: Called when the user clicks the interrupt button while the agent is speaking.
  - `onEnd: () => void`: Called when the user ends the session via the end button or Escape.
  - `face?: ReactNode`: Custom avatar visual replacing the default mochi, such as an agent portrait.
  - `label?: string`: Overrides the default accessible name.
  - `muteLabel?: string`: Overrides the default label of the mute button.
  - `interruptLabel?: string`: Overrides the default label of the interrupt button.
  - `endLabel?: string`: Overrides the default label of the end-conversation button.
  - `connectingText?: string`: Overrides the default text for the status line while connecting.
  - `listeningText?: string`: Overrides the default text for the status line while listening.
  - `thinkingText?: string`: Overrides the default text for the status line while thinking.
  - `speakingText?: string`: Overrides the default text for the status line while speaking.
  - `mutedText?: string`: Overrides the default text for the status line while muted.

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
