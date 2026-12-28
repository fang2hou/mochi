import type { AgentStepState } from "../../../registry/ui/agent-steps";
import { ActivityRow } from "../../../registry/ui/activity-row";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "ActivityRow",
  page: "agent-steps",
  code: '<ActivityRow state={state} text="{text}" durationMs={1200} />',
  root: ".ui-activity-row",
  variants: {
    state: [
      "done",
      "running",
      "waiting",
      "failed",
    ] satisfies readonly AgentStepState[],
    strong: yesOrNo,
    opens: yesOrNo,
  },
  rows: ["state", "strong"],
  about:
    "The one shape of everything an agent does: a sign, a sentence, the time, and what lies behind it.",
  recognise: (element) => ({
    state: element.getAttribute("data-state") ?? "done",
    strong: String(element.hasAttribute("data-strong")),
    opens: String(element.querySelector("button") !== null),
  }),
  render: ({ state, strong, opens }) => (
    <ActivityRow
      state={state as AgentStepState}
      strong={strong === "true"}
      text="Compared the quotes"
      durationMs={12_000}
      detail={opens === "true" ? "Three quotes" : undefined}
      open={false}
    />
  ),
  layers: {
    "[class*='ui-collapsible']": { inPlace: true },
    ".ui-text-morph": { text: "text" },
    ".ui-activity-row__time": { text: "time", shown: "time" },
  },
});
