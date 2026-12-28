import {
  Meter,
  MeterLabel,
  type MeterTone,
  MeterValue,
} from "../../../registry/ui/meter";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Meter",
  code: '<Meter value={64} tone="{tone}" label="Storage" />',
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
  },
  width: 240,
  about:
    "A reading within a range, such as room in use. Drag the end of the fill to where it stands.",
  recognise: (element) => ({
    labelled: String(element.querySelector(".ui-meter__label") !== null),
  }),
  render: ({ tone, labelled }) => (
    <Meter value={64} tone={tone as MeterTone} label="Storage">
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
    ".ui-meter__value": { text: "value" },
  },
});
