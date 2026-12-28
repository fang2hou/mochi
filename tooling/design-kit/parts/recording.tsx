import { Recording } from "../../../registry/ui/recording";
import { describePart } from "../description";

const ignore = () => undefined;

const levels = Array.from(
  { length: 80 },
  (_, at) => 0.25 + 0.6 * Math.abs(Math.sin(at / 3.1) * Math.sin(at / 11)),
);

const words = [
  { start: 0, text: "Let us look at the budget first." },
  { start: 12_000, text: "Travel is the part that grew." },
  { start: 31_000, text: "We can move the offsite to spring." },
];

export default describePart({
  component: "Recording",
  code: '<Recording label="{label}" durationMs={95000} position={position} levels={levels} words={words} />',
  root: ".ui-recording",
  variants: { state: ["rest", "playing", "hearing"] },
  width: 480,
  // The space before the whole length is a gap here, and each part of the wave is cut by its width and not moved
  // under a window, both of which the file can say and neither of which looks different.
  sheet: `
    [data-cell] .ui-recording__clock { display: flex; gap: 3px; }
    [data-cell] .ui-recording__strip { container-type: inline-size; }
    [data-cell] .ui-recording__part { right: auto; width: var(--part); translate: none; }
    [data-cell] .ui-recording__part > span { right: auto; width: 100cqw; translate: none; }
    [data-cell] .ui-recording__needle {
      right: auto; left: calc(var(--recording-at) - 1px); width: 2px; translate: none;
      border-radius: var(--radius-bar); background: var(--color-accent-ink);
    }
    [data-cell] .ui-recording__needle::before { content: none; }
    [data-cell] .ui-recording__mark { isolation: isolate; }
    [data-cell] .ui-recording__mark::after { z-index: -1; }
    [data-cell] .ui-recording__mark[aria-pressed="true"]::after {
      scale: none; inset: 3.4px; border-radius: calc(var(--radius-tag) * 1.4);
    }`,
  render: ({ state }) => (
    <Recording
      label="Weekly meeting"
      durationMs={95_000}
      position={14_000}
      playing={state === "playing"}
      onPlayingChange={ignore}
      onSeek={ignore}
      levels={levels}
      heardMs={state === "hearing" ? 40_000 : undefined}
      words={words}
      marks={[{ id: "1", at: 12_000, label: "Travel" }]}
      currentMark="1"
      onMark={ignore}
    />
  ),
  layers: {
    ".ui-recording": { width: "fixed" },
    ".ui-recording__part": { drawing: true },
    ".ui-recording__clock": { text: "clock" },
    ".ui-recording__words": { name: "words", shown: "transcript" },
  },
});
