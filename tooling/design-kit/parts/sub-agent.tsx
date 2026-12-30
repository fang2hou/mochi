import { Subagent } from "../../../registry/ui/sub-agent";
import type { RunState } from "../../../registry/ui/run-state";
import { describePart, yesOrNo } from "../description";
import { stepLines } from "./agent-steps";

export default describePart({
  component: "Subagent",
  code: '<Subagent name="{name}" text="{text}" state="{run}" />',
  root: ".ui-sub-agent",
  variants: { run: ["done", "running", "failed"], open: yesOrNo },
  width: 400,
  // The list of steps reaches 8 px out of the report; here all of it begins there, which looks the same.
  sheet: `
    [data-cell] .ui-sub-agent .ui-collapsible__content { padding-inline-start: 24px; }
    [data-cell] .ui-sub-agent__detail > .ui-agent-steps__list { margin-inline-start: 0; }
    [data-cell] .ui-sub-agent__result { padding-inline-start: 8px; }
    ${stepLines}`,
  render: ({ run, open }) => (
    <Subagent
      name="Researcher"
      text="Checked the suppliers"
      state={run as RunState}
      open={open === "true"}
      durationMs={run === "running" ? undefined : 21_000}
      steps={[
        { id: "1", state: "done", text: "Read the price lists" },
        {
          id: "2",
          state: run as RunState,
          text: "Compared delivery times",
        },
      ]}
      result="Harbor delivers two days sooner."
    />
  ),
  layers: {
    ".ui-agent-steps__list": { inPlace: true },
    // A step keeps its own box, which the line to the next one stands in.
    ".ui-agent-steps__step": { name: "step" },
    "[class*='ui-collapsible']": { inPlace: true },
    ".ui-activity-row__row, .ui-activity-row__text": { width: "hug" },
    ".ui-sub-agent": { width: "fixed" },
    ".ui-sub-agent > .ui-activity-row": { inPlace: true },
    ".ui-sub-agent > .ui-activity-row > [class*='ui-collapsible'] > .ui-activity-row__row .ui-activity-row__lead":
      { text: "name" },
    ".ui-sub-agent > .ui-activity-row > [class*='ui-collapsible'] > .ui-activity-row__row .ui-text-morph":
      { text: "text" },
    ".ui-sub-agent__result > .ui-label": { text: "result label" },
    ".ui-sub-agent__result > div": { text: "result" },
  },
});
