import { Search } from "lucide-react";
import { type FieldSize, fieldIconSize } from "../../../registry/ui/field-box";
import { Icon } from "../../../registry/ui/icon";
import { Input } from "../../../registry/ui/input";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Input",
  code: "<Input size={size} placeholder={placeholder} />",
  root: ".ui-field-box:not(.ui-textarea, .ui-composer__box, .ui-time-field)",
  variants: {
    size: [
      "regular",
      "large",
      "small",
      "compact",
    ] satisfies readonly FieldSize[],
    filled: yesOrNo,
    state: ["rest", "hover", "focus", "invalid", "readOnly", "disabled"],
  },
  rows: ["size", "filled"],
  recognise: (element) => ({
    filled: String(
      element.querySelector(
        ":not(:placeholder-shown).ui-field-box__control",
      ) !== null,
    ),
  }),
  width: 240,
  target: ({ state }) =>
    state === "focus" ? ".ui-field-box__control" : ".ui-field-box",
  render: ({ size, filled, state }) => {
    const icon = <Icon icon={Search} size={fieldIconSize[size as FieldSize]} />;
    return (
      <Input
        aria-label="Vendor"
        size={size as FieldSize}
        value={filled === "true" ? "Northwind Trading" : ""}
        placeholder="Search vendors"
        aria-invalid={state === "invalid"}
        readOnly={state === "readOnly"}
        disabled={state === "disabled"}
        leading={icon}
        trailing={icon}
      />
    );
  },
  layers: {
    ".ui-field-box__control:placeholder-shown": { text: "placeholder" },
    ".ui-field-box__control:not(:placeholder-shown)": { text: "value" },
    ".ui-field-box__side:first-child": { name: "leading", shown: "leading" },
    ".ui-field-box__side--end": { name: "trailing", shown: "trailing" },
    ".ui-field-box__side:first-child .ui-icon": { swap: "leading icon" },
    ".ui-field-box__side--end .ui-icon": { swap: "trailing icon" },
  },
});
