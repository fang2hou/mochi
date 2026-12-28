import type { FieldSize } from "../../../registry/ui/field-box";
import { SearchField } from "../../../registry/ui/search-field";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "SearchField",
  code: "<SearchField size={size} placeholder={placeholder} />",
  root: ".ui-search-field",
  variants: {
    size: [
      "large",
      "regular",
      "small",
      "compact",
    ] satisfies readonly FieldSize[],
    filled: yesOrNo,
    state: ["rest", "hover", "focus", "disabled"],
  },
  rows: ["size", "filled"],
  width: 280,
  target: ({ state }) =>
    state === "focus" ? ".ui-field-box__control" : ".ui-field-box",
  recognise: (element) => ({
    size:
      ["large", "regular", "small", "compact"].find((size) =>
        element.matches(`.ui-field-box--${size}`),
      ) ?? "regular",
    filled: String(
      element.querySelector("input:not(:placeholder-shown)") !== null,
    ),
  }),
  render: ({ size, filled, state }) => (
    <SearchField
      size={size as FieldSize}
      value={filled === "true" ? "Harbor" : ""}
      placeholder="Search vendors"
      disabled={state === "disabled"}
    />
  ),
  layers: {
    ".ui-field-box__control:placeholder-shown": { text: "placeholder" },
    ".ui-field-box__control:not(:placeholder-shown)": { text: "value" },
    ".ui-search-field__clear": { name: "clear" },
  },
});
