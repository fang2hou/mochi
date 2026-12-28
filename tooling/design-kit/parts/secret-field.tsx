import type { FieldSize } from "../../../registry/ui/field-box";
import { SecretField } from "../../../registry/ui/secret-field";
import { describePart } from "../description";

export default describePart({
  component: "SecretField",
  code: "<SecretField size={size} saved={saved} />",
  root: ".ui-field-box",
  variants: {
    size: [
      "regular",
      "large",
      "small",
      "compact",
    ] satisfies readonly FieldSize[],
    shows: ["saved", "typed", "empty"],
    state: ["rest", "hover", "focus", "invalid", "disabled"],
  },
  rows: ["size", "shows"],
  width: 280,
  about:
    "A key or a token: hidden while it is typed, and only its last characters once it is kept.",
  target: ({ state }) =>
    state === "focus" ? ".ui-field-box__control" : ".ui-field-box",
  recognise: (element) => ({
    shows:
      element.querySelector("[readonly]") !== null
        ? "saved"
        : element.querySelector("input:placeholder-shown") !== null
          ? "empty"
          : "typed",
  }),
  render: ({ size, shows, state }) => (
    <SecretField
      aria-label="API key"
      size={size as FieldSize}
      saved={shows === "saved" ? "2b9f" : undefined}
      // The points stand there as letters, for a layer has no hidden ones.
      value={shows === "typed" ? "••••••••••••" : ""}
      placeholder="Paste a key"
      aria-invalid={state === "invalid"}
      disabled={state === "disabled"}
    />
  ),
  layers: {
    ".ui-field-box__control:placeholder-shown": { text: "placeholder" },
    ".ui-field-box__control:not(:placeholder-shown)": { text: "value" },
    ".ui-field-box__side--end": { name: "trailing" },
    // As high as the field asks, which is lower than the button alone.
    ".ui-field-box__side--end > button": { inPlace: true },
  },
});
