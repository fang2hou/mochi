import { ModelPicker } from "../../../registry/ui/model-picker";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;
const models = [{ value: "swift", label: "Swift" }];
const efforts = [{ value: "medium", label: "Medium" }];

export default describePart({
  component: "ModelPicker",
  code: "<ModelPicker models={models} model={model} onModelChange={setModel} />",
  root: ".ui-model-picker",
  variants: {
    effort: yesOrNo,
    state: ["rest", "hover", "open", "focus", "disabled"],
  },
  target: ".ui-model-picker__half:first-child",
  marks: ({ state }): Record<string, string> =>
    state === "open" ? { "data-popup-open": "" } : {},
  render: ({ effort, state }) => (
    <ModelPicker
      models={models}
      model="swift"
      onModelChange={ignore}
      {...(effort === "true" && {
        efforts,
        effort: "medium",
        onEffortChange: ignore,
      })}
      disabled={state === "disabled"}
    />
  ),
  layers: {
    ".ui-model-picker__half:first-child .ui-stable-width": { text: "model" },
    ".ui-model-picker__half:last-child:not(:first-child) .ui-stable-width": {
      text: "effort name",
    },
  },
});
