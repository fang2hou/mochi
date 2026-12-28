import { ReadAloud, type Reading } from "../../../registry/ui/read-aloud";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "ReadAloud",
  code: '<ReadAloud state="{reading}" onStateChange={setReading} />',
  root: ".ui-read-aloud",
  variants: {
    reading: ["stopped", "playing", "paused"] satisfies readonly Reading[],
    state: ["rest", "hover", "disabled"],
  },
  omit: ({ reading, state }) => reading !== "stopped" && state === "disabled",
  restsAfter: 800,
  // The gold under both buttons lies on a layer of its own, not on a pseudo element of it.
  sheet: `
    [data-cell] .ui-read-aloud__body { background: var(--color-accent-tint); }
    [data-cell] [data-reading="playing"] .ui-read-aloud__body { background: var(--color-accent-fill); }
    [data-cell] [data-reading="playing"]:has([data-force]) .ui-read-aloud__body { background: color-mix(in srgb, currentColor 6%, var(--color-accent-fill)); }
    [data-cell] [data-reading="paused"]:has([data-force]) .ui-read-aloud__body { background: color-mix(in srgb, currentColor 6%, var(--color-accent-tint)); }
    [data-cell] [data-reading="stopped"] .ui-read-aloud__main[data-force] { background: var(--color-accent-tint) !important; }`,
  target: ".ui-read-aloud__main",
  layers: {
    ".ui-read-aloud": { width: "fixed" },
    ".ui-read-aloud__main": { inPlace: true },
    ".ui-read-aloud__stop": { inPlace: true },
  },
  render: ({ reading, state }) => (
    <ReadAloud
      state={reading as Reading}
      onStateChange={ignore}
      disabled={state === "disabled"}
    />
  ),
});
