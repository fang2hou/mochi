import {
  VoiceConversation,
  type VoiceState,
} from "../../../registry/ui/voice-conversation";
import { VoiceAvatar } from "../../../registry/ui/voice-avatar";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "VoiceConversation",
  code: '<VoiceConversation state="{voice}" muted={muted} onMutedChange={setMuted} onInterrupt={interrupt} onEnd={end} />',
  root: ".ui-voice-conversation",
  variants: {
    voice: [
      "listening",
      "speaking",
      "thinking",
      "connecting",
    ] satisfies readonly VoiceState[],
    muted: ["false", "true"],
  },
  omit: ({ voice, muted }) => muted === "true" && voice !== "listening",
  restsAfter: 1500,
  width: 400,
  render: ({ voice, muted }) => (
    <VoiceConversation
      state={voice as VoiceState}
      muted={muted === "true"}
      onMutedChange={ignore}
      onInterrupt={ignore}
      onEnd={ignore}
      level={voice === "speaking" ? 0.6 : 0}
      face={
        <VoiceAvatar
          state={voice as VoiceState}
          muted={muted === "true"}
          size={160}
          paused
          className="ui-voice-conversation__face"
        />
      }
      caption={{
        id: "1",
        from: "agent",
        text: "You have two meetings tomorrow.",
      }}
    />
  ),
  layers: {
    ".ui-voice-conversation__stage": { height: "fixed" },
    ".ui-voice-conversation__controls > *": { minWidth: 119 },
    ".ui-voice-conversation": { width: "fixed" },
    ".ui-voice-conversation__words": { text: "caption" },
  },
});
