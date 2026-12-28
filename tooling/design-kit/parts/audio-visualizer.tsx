import { AudioVisualizer } from "../../../registry/ui/audio-visualizer";
import { describePart } from "../description";

const said = { quiet: 0, speaking: 0.7 } as const;

export default describePart({
  component: "AudioVisualizer",
  code: "<AudioVisualizer level={level} />",
  root: ".ui-audio-visualizer",
  variants: { voice: ["speaking", "quiet"] },
  restsAfter: 1500,
  keepsSize: true,
  takesInk: true,
  render: ({ voice }) => (
    <AudioVisualizer level={said[voice as keyof typeof said]} />
  ),
  layers: { ".ui-audio-visualizer": { drawing: true } },
});
