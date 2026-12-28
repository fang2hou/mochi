import { StateStrip, type StripDay } from "../../../registry/ui/state-strip";
import { describePart } from "../description";

const states = {
  up: { label: "Operational", tone: "success" },
  slow: { label: "Degraded", tone: "warning" },
  down: { label: "Outage", tone: "danger" },
} as const;

const days = Array.from({ length: 30 }, (_, index): StripDay => ({
  day: `2026-06-${String(index + 1).padStart(2, "0")}`,
  state:
    index < 3 ? null : index === 12 ? "down" : index === 20 ? "slow" : "up",
}));

export default describePart({
  component: "StateStrip",
  code: "<StateStrip label={label} data={data} config={config} />",
  root: ".ui-state-strip",
  page: "chart",
  variants: {},
  width: 420,
  render: () => <StateStrip label="Sign-in" data={days} config={states} />,
  layers: { ".ui-state-strip": { width: "fixed" } },
});
