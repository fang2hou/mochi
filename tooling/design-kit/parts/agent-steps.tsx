import {
  type AgentStep,
  AgentStepList,
  AgentSteps,
} from "../../../registry/ui/agent-steps";
import { describePart, yesOrNo } from "../description";

const steps = (last: AgentStep["state"]): readonly AgentStep[] => [
  { id: "1", state: "done", text: "Read the two quotes", durationMs: 4_000 },
  { id: "2", state: "done", text: "Compared the totals", durationMs: 9_000 },
  { id: "3", state: last, text: "Drafted the reply" },
];

// The file draws no line down the side of a box: here the line between two icons is a ground behind the step.
export const stepLines = `
  [data-cell] .ui-agent-steps__step { isolation: isolate; }
  [data-cell] .ui-agent-steps__step:not(:last-child)::before {
    z-index: -1; border: 0; width: 1px; background: var(--color-border-strong);
  }`;

export default describePart(
  {
    component: "AgentStepList",
    page: "agent-steps",
    code: "<AgentStepList steps={steps} />",
    root: ".ui-agent-steps__list",
    variants: {},
    width: 400,
    sheet: stepLines,
    render: () => <AgentStepList steps={steps("running")} />,
    layers: {
      "[class*='ui-collapsible']": { inPlace: true },
      ".ui-activity-row__row, .ui-activity-row__text": { width: "hug" },
      ".ui-agent-steps__list": { width: "fixed", slot: "steps" },
      // A step keeps its own box, which the line to the next one stands in.
      ".ui-agent-steps__step": { name: "step" },
    },
  },
  {
    component: "AgentSteps",
    code: "<AgentSteps steps={steps} />",
    root: ".ui-agent-steps",
    variants: { run: ["done", "running", "failed"], open: yesOrNo },
    width: 400,
    sheet: stepLines,
    render: ({ run, open }) => (
      <AgentSteps
        open={open === "true"}
        steps={steps(run as AgentStep["state"])}
        durationMs={run === "done" ? 13_000 : undefined}
      />
    ),
    layers: {
      "[class*='ui-collapsible']": { inPlace: true },
      ".ui-activity-row__row, .ui-activity-row__text": { width: "hug" },
      ".ui-agent-steps": { width: "fixed" },
      // A step keeps its own box, which the line to the next one stands in.
      ".ui-agent-steps__step": { name: "step" },
      ".ui-agent-steps > .ui-activity-row": { inPlace: true },
      ".ui-agent-steps__list": { inPlace: true },
      ".ui-agent-steps > .ui-activity-row > .ui-activity-row__row .ui-text-morph, .ui-agent-steps > .ui-activity-row > [class*='ui-collapsible'] > .ui-activity-row__row .ui-stable-width, .ui-agent-steps > .ui-activity-row > [class*='ui-collapsible'] > .ui-activity-row__row .ui-text-morph":
        { text: "label" },
    },
  },
);
