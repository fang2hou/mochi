import {
  Surface,
  type SurfaceRadius,
  type SurfaceTone,
} from "../../../registry/ui/surface";
import { describePart, yesOrNo } from "../description";

const radii = [
  "card",
  "control",
  "section",
  "dialog",
  "sheet",
] satisfies readonly SurfaceRadius[];

export default describePart({
  component: "Surface",
  code: '<Surface tone="{tone}" radius="{radius}"{outlined ? " outlined" : ""}>…</Surface>',
  root: ".ui-surface-area:not(.ui-card)",
  variants: {
    tone: [
      "surface",
      "subtle",
      "sunken",
      "accent",
      "ai",
      "success",
      "warning",
      "danger",
    ] satisfies readonly SurfaceTone[],
    radius: radii,
    outlined: yesOrNo,
  },
  omit: ({ tone, radius }) => tone !== "surface" && radius !== "card",
  width: 200,
  isOnDesk: ({ tone }) => tone === "surface",
  recognise: (element) => ({
    tone: element.getAttribute("data-tone") ?? "surface",
    radius: element.getAttribute("data-radius") ?? "card",
    outlined: String(element.hasAttribute("data-outlined")),
  }),
  render: ({ tone, radius, outlined }) => (
    <Surface
      tone={tone as SurfaceTone}
      radius={radius as SurfaceRadius}
      outlined={outlined === "true"}
      style={{ height: 120 }}
    />
  ),
  layers: { ".ui-surface-area": { slot: "children" } },
});
