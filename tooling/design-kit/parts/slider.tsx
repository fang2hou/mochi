import { Slider } from "../../../registry/ui/slider";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart({
  component: "Slider",
  code: '<Slider label="{label}" showValue defaultValue={value} />',
  root: ".ui-slider",
  variants: {
    range: yesOrNo,
    state: pressStates,
    value: ["50", "0", "25", "75", "100"],
  },
  omit: ({ range, state, value }) =>
    (range === "true" && state !== "rest" && state !== "disabled") ||
    (value !== "50" && (range === "true" || state !== "rest")),
  rows: ["range"],
  width: 280,
  about:
    "A value set by dragging. For a value between two of these, move the thumb and the end of the fill together.",
  // The fill is placed by its offset, which only a box out of the flow keeps.
  sheet: "[data-cell] .ui-slider__fill { position: absolute !important; }",
  target: ({ state }) =>
    state === "focus" ? ".ui-slider__thumb input" : ".ui-slider__control",
  marks: ({ state }): Record<string, string> =>
    state === "pressed" ? { "data-dragging": "" } : {},
  recognise: (element) => {
    const isRange = element.querySelectorAll(".ui-slider__thumb").length > 1;
    const {
      value = "0",
      min = "0",
      max = "100",
    } = element.querySelector("input") ?? {};
    const share = (Number(value) - Number(min)) / (Number(max) - Number(min));
    return {
      range: String(isRange),
      value: isRange ? "50" : String(Math.round(share * 4) * 25),
    };
  },
  render: ({ range, state, value }) => (
    <Slider
      label="Budget"
      showValue
      thumbLabels={["From", "To"]}
      defaultValue={range === "true" ? [20, 70] : Number(value)}
      disabled={state === "disabled"}
    />
  ),
  layers: {
    ".ui-slider": { width: "fixed" },
    ".ui-slider__head": { shown: "head" },
    ".ui-slider__thumb input": { skip: true },
    ".ui-slider__fill": { width: "fixed" },
    ".ui-slider__label": { text: "label", shown: "label" },
    ".ui-slider__value": { shown: "show value" },
  },
});
