import { AgentField } from "../../../registry/ui/agent-field";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "AgentField",
  code: '<AgentField label="{label}" value="{value}" onCheck={check} />',
  root: ".ui-agent-field",
  variants: {
    field: ["sure", "asks", "checked", "readings"],
    open: yesOrNo,
    state: ["rest", "hover"],
  },
  omit: ({ field, open, state }) =>
    (field === "readings" && open === "false") ||
    (open === "true" && state === "hover"),
  width: 420,
  // The sign floats at the end of the line; the file places it there by itself.
  sheet: `
    [data-cell] .ui-agent-field__readings { flex-direction: column; flex-wrap: nowrap; }
    [data-cell] .ui-agent-field__readings > .ui-agent-field__reading { flex-basis: auto; }
    [data-cell] .ui-agent-field__text > span { position: relative; display: block; }
    [data-cell] .ui-agent-field__state {
      float: none; position: absolute; right: 0; margin: 0;
      top: calc((1lh - 24px) / 2 + (var(--ink-under) - var(--ink-over)) * 0.5em);
    }`,
  target: ".ui-agent-field__line",
  recognise: (element) => ({
    field:
      element.getAttribute("data-state") === "checked"
        ? "checked"
        : element.getAttribute("data-state") === "open"
          ? "asks"
          : "sure",
  }),
  render: ({ field, open }) => (
    <AgentField
      label="Total"
      value={field === "readings" ? "" : "$1,240.00"}
      open={open === "true"}
      checked={field === "checked"}
      {...((field === "asks" || field === "readings") && {
        asks: "The quote shows two amounts.",
      })}
      {...(field === "readings" && {
        readings: [
          { value: "$1,240.00", note: "With delivery" },
          { value: "$1,100.00", note: "Without delivery" },
        ],
      })}
      source="Quote, page 2"
      onCheck={ignore}
      onReopen={ignore}
    />
  ),
  layers: {
    ".ui-agent-field__reading, .ui-agent-field__note > .ui-inline-meta": {
      inPlace: true,
    },
    ".ui-description-list": { inPlace: true },
    "[class*='ui-collapsible']": { inPlace: true },
    ".ui-agent-field": { width: "fixed" },
    ".ui-agent-field__name": { text: "label" },
    ".ui-agent-field__value": { text: "value" },
    ".ui-agent-field__state > .ui-badge": { shown: "flag" },
    ".ui-agent-field__asks .ui-ink-box > span": { text: "asks" },
  },
});
