import {
  Meter,
  MeterLabel,
  type MeterTone,
  MeterValue,
} from "../../../registry/ui/meter";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Meter",
  code: '<Meter value={value} tone="{tone}" label="Storage" />',
  root: ".ui-meter",
  variants: {
    tone: [
      "accent",
      "success",
      "warning",
      "danger",
      "ai",
    ] satisfies readonly MeterTone[],
    labelled: yesOrNo,
    value: ["50", "0", "25", "75", "100"],
  },
  rows: ["tone", "labelled"],
  width: 240,
  about:
    "A reading within a range, such as room in use. For a value between two of these, drag the end of the fill.",
  recognise: (element) => ({
    labelled: String(element.querySelector(".ui-meter__label") !== null),
    value: String(
      Math.round(Number(element.getAttribute("aria-valuenow")) / 25) * 25,
    ),
  }),
  render: ({ tone, labelled, value }) => (
    <Meter value={Number(value)} tone={tone as MeterTone} label="Storage">
      {labelled === "true" && (
        <>
          <MeterLabel>Storage</MeterLabel>
          <MeterValue />
        </>
      )}
    </Meter>
  ),
  layers: {
    ".ui-meter__fill": { width: "fixed" },
    ".ui-meter__label": { text: "label" },
  },
});
