import { Plan } from "../../../registry/ui/plan";
import { describePart } from "../description";
import { stepLines } from "./agent-steps";

export default describePart({
  component: "Plan",
  code: "<Plan steps={steps} />",
  root: ".ui-plan",
  variants: { open: ["true", "false"] },
  width: 400,
  sheet: stepLines,
  render: ({ open }) => (
    <Plan
      open={open === "true"}
      steps={[
        { id: "1", state: "done", text: "Collect the receipts" },
        { id: "2", state: "running", text: "Total them by team" },
        { id: "3", state: "waiting", text: "Send the summary" },
      ]}
    />
  ),
  layers: {
    "[class*='ui-collapsible']": { inPlace: true },
    // Instances of these would show the value and the steps of their mains.
    ".ui-progress, .ui-agent-steps__list": { inPlace: true },
    // A step keeps its own box, which the line to the next one stands in.
    ".ui-agent-steps__step": { name: "step" },
    ".ui-plan": { width: "fixed" },
    ".ui-plan__title": { text: "title" },
    ".ui-plan__count": { text: "count" },
  },
});
