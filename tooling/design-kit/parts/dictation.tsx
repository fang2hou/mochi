import { Dictation } from "../../../registry/ui/dictation";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;
type Phase = "listening" | "asking" | "refused" | "silent" | "broken";

export default describePart({
  component: "Dictation",
  code: "<Dictation phase={phase} since={since} onAccept={accept} onCancel={cancel} onRetry={retry} />",
  root: ".ui-dictation",
  variants: {
    phase: ["listening", "asking", "refused", "silent", "broken"],
    text: yesOrNo,
  },
  omit: ({ phase, text }) => text === "true" && phase !== "broken",
  width: 440,
  restsAfter: 800,
  about:
    "The row of a composer while it listens: cancel, the voice, the time and accept.",
  render: ({ phase, text }) => (
    <Dictation
      phase={phase as Phase}
      level={0.6}
      // A time to come shows as none, however long a build takes.
      since={Date.now() + 3_600_000}
      hasText={text === "true"}
      onAccept={ignore}
      onCancel={ignore}
      onRetry={ignore}
    />
  ),
  layers: {
    ".ui-dictation": { width: "fixed" },
    // An instance keeps the width of its drawing.
    ".ui-audio-visualizer": {
      name: "voice",
      width: "fill",
      drawing: true,
      inPlace: true,
    },
    ".ui-dictation__asking": { text: "waiting" },
    ".ui-dictation__time > .ui-tabular": { text: "time" },
    ".ui-dictation__end": { text: "message" },
  },
});
