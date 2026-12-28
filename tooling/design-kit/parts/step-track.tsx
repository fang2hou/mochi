import { StepTrack } from "../../../registry/ui/step-track";
import { describePart, yesOrNo } from "../description";

const steps = [
  { id: "ordered", label: "Ordered", note: "Mon" },
  { id: "packed", label: "Packed", note: "Tue" },
  { id: "shipped", label: "Shipped", note: "Wed" },
  { id: "delivered", label: "Delivered", note: "Fri" },
];

const stage = `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-step-track > li:not(:last-child)::before { height: 0; background: none; border-top: 2px solid var(--color-border-strong); }
    [data-cell] .ui-step-track > li[data-passed]::before { border-top-color: var(--color-text-2); }
    [data-cell] .ui-step-track > li { align-self: flex-start; }
    [data-cell] .ui-step-track > li::after { display: none !important; }`;

// The ground of a step stands out to the left of its words; here everything moves in by as much.
const pressableStage = `${stage}
    [data-cell] .ui-step-track__button { margin: 0; }
    [data-cell] .ui-step-track:has(button) > li { padding-top: calc(var(--mark) + 2 * var(--space-2)); }
    [data-cell] .ui-step-track:has(button) > li:last-child { padding-top: calc(var(--mark) + 3 * var(--space-2)); padding-left: var(--space-3); }
    [data-cell] .ui-step-track:has(button) .ui-step-track__mark { position: absolute; top: var(--space-2); left: var(--space-3); margin: 0; }
    [data-cell] .ui-step-track:has(button) > li:not(:last-child)::before { left: calc(var(--mark) + var(--space-2) + var(--space-3)); right: calc(var(--space-2) - var(--space-3)); }
    [data-cell] .ui-step-track:has(button) > li[data-failed] > .ui-step-track__mark { top: calc(var(--space-2) - 2px); left: calc(var(--space-3) - 2px); width: 16px; height: 16px; border: 0; }`;

export default describePart(
  {
    component: "StepTrack",
    code: '<StepTrack label="Parcel" steps={steps} current="shipped" />',
    root: ".ui-step-track:not(:has(button))",
    variants: {
      current: ["ordered", "packed", "shipped", "delivered"],
      cancelled: ["false", "true"],
    },
    omit: ({ current, cancelled }) =>
      cancelled === "true" && current !== "packed",
    width: 420,
    restsAfter: 600,
    sheet: stage,
    render: ({ current, cancelled }) => (
      <StepTrack
        label="Parcel"
        steps={steps}
        current={current!}
        cancelled={cancelled === "true"}
      />
    ),
    layers: {
      ".ui-step-track": { width: "fixed" },
      ".ui-step-track > li": { height: "hug" },
      "li:nth-child(1) .ui-step-track__title": { text: "first" },
      "li:nth-child(2) .ui-step-track__title": { text: "second" },
      "li:nth-child(3) .ui-step-track__title": { text: "third" },
      "li:nth-child(4) .ui-step-track__title": { text: "fourth" },
      "li:nth-child(1) .ui-step-track__note": { text: "first note" },
      "li:nth-child(2) .ui-step-track__note": { text: "second note" },
      "li:nth-child(3) .ui-step-track__note": { text: "third note" },
      "li:nth-child(4) .ui-step-track__note": { text: "fourth note" },
    },
  },
  {
    component: "PressableStepTrack",
    code: '<StepTrack label="Checkout" steps={steps} current="payment" onCurrentChange={setStep} />',
    root: ".ui-step-track:has(button)",
    variants: { failed: yesOrNo, state: ["rest", "hover", "focus"] },
    omit: ({ failed, state }) => failed === "true" && state !== "rest",
    width: 420,
    target: "li:first-child > button",
    sheet: pressableStage,
    render: ({ failed }) => (
      <StepTrack
        label="Checkout"
        current="payment"
        onCurrentChange={() => undefined}
        steps={[
          { id: "address", label: "Address", note: "Brooklyn" },
          { id: "delivery", label: "Delivery", note: "Express" },
          {
            id: "payment",
            label: "Payment",
            note: failed === "true" ? "Card declined" : undefined,
            failed: failed === "true",
          },
          { id: "review", label: "Review" },
        ]}
      />
    ),
    layers: {
      ".ui-step-track": { width: "fixed" },
      ".ui-step-track > li": { height: "hug" },
      "li:nth-child(1) .ui-step-track__title": { text: "first" },
      "li:nth-child(2) .ui-step-track__title": { text: "second" },
      "li:nth-child(3) .ui-step-track__title": { text: "third" },
      "li:nth-child(4) .ui-step-track__title": { text: "fourth" },
    },
  },
);
