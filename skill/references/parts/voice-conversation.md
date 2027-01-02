# voice-conversation

Live voice mode replacing the chat thread: a mochi that listens, thinks, and speaks, with subtitles, mute, interrupt, and end controls. Spoken turns stay in the thread as regular messages.

Not for: dictating one message (`dictation`) or a call with people.

```sh
npx @fang2hou/mochi@latest add voice-conversation
```

Files: `voice-conversation.tsx`, `voice-conversation.css`. Comes with: `announcement`, `audio-visualizer`, `button`, `content-transition`, `glide`, `icon`, `part`, `presence`, `toggle`, `transcript`, `ui-text`, `use-joined-ref`, `use-takeover`, `voice-avatar`, `voice-motion`. npm: `lucide-react@^1.91.0`.

## Components

- `VoiceConversation`: plus the props of `<section>`
  - `state: VoiceState`: What the agent is doing: `connecting`, `listening`, `thinking` or `speaking`.
  - `level?: Loudness`: How loud the voice is, from 0 to 1: the user's while it listens, the agent's while it speaks. A function is asked in every frame.
  - `caption?: VoiceCaption`: What is being said, with who says it. One sentence or two at a time, for it is read while it is spoken.
  - `muted: boolean`: Says that the microphone is off.
  - `onMutedChange: (muted: boolean) => void`: Called with the new state when the microphone is turned off or on.
  - `onInterrupt: () => void`: Called when the user breaks in by the button while the agent speaks.
  - `onEnd: () => void`: Called when the conversation is to end, by the button or by Escape.
  - `face?: ReactNode`: In place of the mochi, such as a picture of your agent.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `muteLabel?: string`: Your own words for the button that turns the microphone off.
  - `interruptLabel?: string`: Your own words for the button that breaks in.
  - `endLabel?: string`: Your own words for the button that ends the conversation.
  - `connectingText?: string`: Your own words for the line while it connects.
  - `listeningText?: string`: Your own words for the line while it listens.
  - `thinkingText?: string`: Your own words for the line while it thinks.
  - `speakingText?: string`: Your own words for the line while it speaks.
  - `mutedText?: string`: Your own words for the line while the microphone is off.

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
