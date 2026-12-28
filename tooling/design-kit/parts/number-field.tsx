import { Clock } from "lucide-react";
import { type FieldSize, fieldIconSize } from "../../../registry/ui/field-box";
import { Icon } from "../../../registry/ui/icon";
import { NumberField } from "../../../registry/ui/number-field";
import { describePart } from "../description";

export default describePart({
  component: "NumberField",
  code: '<NumberField size="{size}" unit="{unit}" defaultValue={30} />',
  root: ".ui-number-field",
  variants: {
    size: [
      "regular",
      "large",
      "small",
      "compact",
    ] satisfies readonly FieldSize[],
    steppers: ["true", "false"],
    state: ["rest", "hover", "focus", "invalid", "disabled"],
  },
  omit: ({ size, state }) => size !== "regular" && state !== "rest",
  rows: ["size", "steppers"],
  width: 200,
  target: ({ state }) =>
    state === "focus" ? ".ui-field-box__control" : ".ui-field-box",
  recognise: (element) => ({
    size:
      ["large", "small", "compact"].find((size) =>
        element.querySelector(`.ui-field-box--${size}`),
      ) ?? "regular",
    steppers: String(element.querySelector(".ui-number-field__steps") !== null),
  }),
  render: ({ size, steppers, state }) => (
    <NumberField
      label="Duration"
      size={size as FieldSize}
      leading={<Icon icon={Clock} size={fieldIconSize[size as FieldSize]} />}
      unit="min"
      steppers={steppers === "true"}
      defaultValue={30}
      disabled={state === "disabled"}
      aria-invalid={state === "invalid" || undefined}
    />
  ),
  marks: ({ state }): Record<string, string> =>
    state === "invalid" ? { "aria-invalid": "true" } : {},
  layers: {
    ".ui-field-box": { inPlace: true },
    ".ui-field-box__control": { text: "value" },
    ".ui-field-box__side:first-child": { name: "leading", shown: "leading" },
    ".ui-field-box__side:first-child .ui-icon": { swap: "leading icon" },
    ".ui-number-field__unit": { text: "unit", shown: "unit" },
  },
});
