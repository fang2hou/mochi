import {
  Progress,
  ProgressLabel,
  type ProgressTone,
  ProgressValue,
} from "../../../registry/ui/progress";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Progress",
  code: '<Progress value={value} tone={tone} label="…" />',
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
    value: ["50", "0", "25", "75", "100"],
  },
  rows: ["tone", "labelled"],
  width: 240,
  about:
    "How far something has come. For a value between two of these, drag the end of the fill.",
  recognise: (element) => ({
    labelled: String(element.querySelector(".ui-progress__label") !== null),
    value: String(
      Math.round(Number(element.getAttribute("aria-valuenow")) / 25) * 25,
    ),
  }),
  render: ({ tone, labelled, value }) => (
    <Progress value={Number(value)} tone={tone as ProgressTone} label="Upload">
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
  },
});
