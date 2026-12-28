import { Textarea } from "../../../registry/ui/textarea";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Textarea",
  code: "<Textarea placeholder={placeholder} />",
  root: ".ui-textarea:not(.ui-composer__box)",
  variants: {
    filled: yesOrNo,
    state: ["rest", "hover", "focus", "invalid", "readOnly", "disabled"],
  },
  width: 320,
  target: ({ state }) =>
    state === "focus" ? ".ui-textarea__input" : ".ui-field-box",
  recognise: (element) => ({
    filled: String(
      element.querySelector(":not(:placeholder-shown)textarea") !== null,
    ),
  }),
  render: ({ filled, state }) => (
    <Textarea
      aria-label="Notes"
      value={
        filled === "true"
          ? "The delivery moves to the second week, so the invoice waits for it."
          : ""
      }
      placeholder="Notes for accounting"
      aria-invalid={state === "invalid"}
      readOnly={state === "readOnly"}
      disabled={state === "disabled"}
      footer={<span>68 / 200</span>}
    />
  ),
  layers: {
    ".ui-textarea": { width: "fixed" },
    ".ui-textarea__input:placeholder-shown": { text: "placeholder" },
    ".ui-textarea__input:not(:placeholder-shown)": { text: "value" },
    ".ui-textarea__foot": { name: "footer", shown: "footer" },
    ".ui-textarea__foot > span": { text: "count" },
  },
});
