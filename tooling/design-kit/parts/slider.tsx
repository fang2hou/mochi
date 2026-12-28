import { Slider } from "../../../registry/ui/slider";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart({
  component: "Slider",
  code: '<Slider label="{label}" showValue defaultValue={40} />',
  root: ".ui-slider",
  variants: { range: yesOrNo, state: pressStates },
  omit: ({ range, state }) =>
    range === "true" && state !== "rest" && state !== "disabled",
  rows: ["range"],
  width: 280,
  about:
    "A value set by dragging. Move the thumb and the end of the fill together.",
  // The fill is placed by its offset, which only a box out of the flow keeps.
  sheet: "[data-cell] .ui-slider__fill { position: absolute !important; }",
  target: ({ state }) =>
    state === "focus" ? ".ui-slider__thumb input" : ".ui-slider__control",
  marks: ({ state }): Record<string, string> =>
    state === "pressed" ? { "data-dragging": "" } : {},
  recognise: (element) => ({
    range: String(element.querySelectorAll(".ui-slider__thumb").length > 1),
  }),
  render: ({ range, state }) => (
    <Slider
      label="Budget"
      showValue
      thumbLabels={["From", "To"]}
      defaultValue={range === "true" ? [20, 70] : 40}
      disabled={state === "disabled"}
    />
  ),
  layers: {
    ".ui-slider": { width: "fixed" },
    ".ui-slider__head": { shown: "head" },
    ".ui-slider__thumb input": { skip: true },
    ".ui-slider__fill": { width: "fixed" },
    ".ui-slider__label": { text: "label", shown: "label" },
    ".ui-slider__value": { text: "value", shown: "show value" },
  },
});
