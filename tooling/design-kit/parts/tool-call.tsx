import { ToolCall } from "../../../registry/ui/tool-call";
import type { RunState } from "../../../registry/ui/run-state";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "ToolCall",
  code: '<ToolCall state="{run}" text="{text}" />',
  root: ".ui-tool-call",
  variants: { run: ["done", "running", "failed"], open: yesOrNo },
  width: 420,
  // The file draws no line down the side of a box: here the line beside the call is a ground behind it.
  sheet: `
    [data-cell] .ui-tool-call__detail { isolation: isolate; }
    [data-cell] .ui-tool-call__detail::before {
      z-index: -1; border: 0; width: var(--detail-line); background: var(--color-border-strong);
    }`,
  render: ({ run, open }) => (
    <ToolCall
      state={run as RunState}
      text="Searched the calendar"
      open={open === "true"}
      durationMs={run === "running" ? undefined : 2_000}
      input={[["Week", "March 12"]]}
      {...(run === "done" && { output: "Three free hours on Friday." })}
      {...(run === "failed" && { error: "The calendar did not answer." })}
    />
  ),
  layers: {
    ".ui-description-list": { inPlace: true },
    "[class*='ui-collapsible']": { inPlace: true },
    ".ui-activity-row__row, .ui-activity-row__text": { width: "hug" },
    ".ui-tool-call": { width: "fixed" },
    ".ui-tool-call > .ui-activity-row": { inPlace: true },
    ".ui-tool-call > .ui-activity-row > [class*='ui-collapsible'] > .ui-activity-row__row .ui-text-morph":
      { text: "text" },
    ".ui-tool-call__part:last-child > div": { text: "result" },
  },
});
