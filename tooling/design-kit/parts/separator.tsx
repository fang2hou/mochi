import { Separator } from "../../../registry/ui/separator";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Separator",
  code: '<Separator orientation="{orientation}" />',
  root: ".ui-separator",
  variants: { orientation: ["horizontal", "vertical"], labelled: yesOrNo },
  omit: ({ orientation, labelled }) =>
    orientation === "vertical" && labelled === "true",
  width: 240,
  recognise: (element) => ({
    orientation: element.getAttribute("data-orientation") ?? "horizontal",
    labelled: String(element.hasAttribute("data-labelled")),
  }),
  render: ({ orientation, labelled }) =>
    orientation === "vertical" ? (
      <div style={{ display: "flex", height: 24 }}>
        <Separator orientation="vertical" />
      </div>
    ) : (
      <Separator>{labelled === "true" ? "March 12" : undefined}</Separator>
    ),
  layers: { ".ui-separator__label": { text: "children" } },
});
