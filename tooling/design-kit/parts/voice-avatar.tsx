import {
  VoiceAvatar,
  type VoiceState,
} from "../../../registry/ui/voice-avatar";
import { describePart } from "../description";

export default describePart({
  component: "VoiceAvatar",
  code: '<VoiceAvatar state="{voice}" />',
  root: ".ui-voice-avatar",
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
  restsAfter: 800,
  keepsSize: true,
  // The halo reaches past the face, and a drawing ends at its box: the box is larger and what is in it stays.
  sheet: `
    [data-cell] .ui-voice-avatar__breath { inset: -20px; }
    [data-cell] .ui-voice-avatar__breath > * {
      inset: 20px; width: calc(100% - 40px); height: calc(100% - 40px);
    }`,
  recognise: (element) => ({
    voice: element.getAttribute("data-state") ?? "listening",
    muted: String(element.hasAttribute("data-deaf")),
  }),
  render: ({ voice, muted }) => (
    <VoiceAvatar
      state={voice as VoiceState}
      muted={muted === "true"}
      size={160}
      paused
    />
  ),
  layers: { ".ui-voice-avatar__breath": { drawing: true } },
});
