import {
  Progress,
  ProgressLabel,
  type ProgressTone,
  ProgressValue,
} from "../../../registry/ui/progress";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Progress",
  code: '<Progress value={60} tone={tone} label="…" />',
  root: ".ui-progress",
  variants: {
    tone: [
      "success",
      "accent",
      "warning",
      "danger",
      "ai",
    ] satisfies readonly ProgressTone[],
    labelled: yesOrNo,
  },
  width: 240,
  about:
    "How far something has come. Drag the end of the fill to where it stands.",
  recognise: (element) => ({
    labelled: String(element.querySelector(".ui-progress__label") !== null),
  }),
  render: ({ tone, labelled }) => (
    <Progress value={60} tone={tone as ProgressTone} label="Upload">
      {labelled === "true" && (
        <>
          <ProgressLabel>Upload</ProgressLabel>
          <ProgressValue />
        </>
      )}
    </Progress>
  ),
  layers: {
    ".ui-progress__label": { text: "label" },
    ".ui-progress__value": { text: "value" },
  },
});
