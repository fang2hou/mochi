import { Approval, type Decision } from "../../../registry/ui/approval";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Approval",
  code: '<Approval request="{request}" onDecide={decide} />',
  root: ".ui-approval",
  variants: {
    decision: ["waiting", "allowed", "always", "refused"],
    allowAlways: yesOrNo,
  },
  omit: ({ decision, allowAlways }) =>
    allowAlways === "true" && decision !== "waiting",
  width: 420,
  // Both lie in the one cell of a grid; a row that ends there says the same.
  sheet: `
    [data-cell] .ui-approval__foot { display: flex; justify-content: flex-end; }
    [data-cell] .ui-approval__words, [data-cell] .ui-approval__room > * { margin-top: 0; }`,
  render: ({ decision, allowAlways }) => (
    <Approval
      request="Send the summary to the whole team?"
      facts={[
        ["To", "Finance team"],
        ["Attached", "March summary"],
      ]}
      allowAlways={allowAlways === "true"}
      {...(decision !== "waiting" && { decision: decision as Decision })}
    />
  ),
  layers: {
    ".ui-approval__words .ui-textarea": { inPlace: true },
    ".ui-approval__result .ui-inline-meta": { inPlace: true },
    ".ui-approval__buttons > .ui-button": { minWidth: 105 },
    ".ui-approval__buttons:has(:nth-child(3)) > .ui-button": { minWidth: 116 },
    ".ui-approval": { width: "fixed" },
    ".ui-approval__request": { text: "request" },
    ".ui-approval > .ui-description-list": { name: "facts", inPlace: true },
    ".ui-approval__result .ui-meta__item": { text: "outcome" },
  },
});
