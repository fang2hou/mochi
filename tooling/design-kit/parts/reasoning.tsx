import { Reasoning } from "../../../registry/ui/reasoning";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Reasoning",
  code: "<Reasoning thinking={thinking}>{children}</Reasoning>",
  root: ".ui-reasoning",
  variants: { thinking: yesOrNo, open: yesOrNo },
  width: 420,
  render: ({ thinking, open }) => (
    <Reasoning
      thinking={thinking === "true"}
      open={open === "true"}
      durationMs={thinking === "true" ? undefined : 8_000}
    >
      The second quote looks lower, but delivery is charged apart.
    </Reasoning>
  ),
  layers: {
    ".ui-reasoning .ui-stable-width-text": { width: "fixed" },
    "[class*='ui-collapsible']": { inPlace: true },
    ".ui-activity-row__row, .ui-activity-row__text": { width: "hug" },
    ".ui-reasoning": { width: "fixed" },
    ".ui-reasoning > .ui-activity-row": { inPlace: true },
    ".ui-reasoning .ui-stable-width, .ui-reasoning .ui-activity-row__text .ui-text-morph":
      { text: "label" },
    ".ui-reasoning__text": { text: "children" },
  },
});
