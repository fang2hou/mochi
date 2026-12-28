import type { IconSize } from "../../../registry/ui/icon";
import { Spinner } from "../../../registry/ui/spinner";
import { describePart } from "../description";

export default describePart({
  component: "Spinner",
  code: "<Spinner size={size} />",
  root: ".ui-spinner",
  variants: { size: ["16", "12", "14", "20", "24"] },
  keepsSize: true,
  takesInk: true,
  // A picture from the middle of the film, where the dough is long.
  sheet:
    ".ui-spinner__dough { translate: -40% calc(-100% * 2 / 6) !important; }",
  recognise: (element) => ({
    size: String(Math.round(element.getBoundingClientRect().width)),
  }),
  render: ({ size }) => <Spinner size={Number(size) as IconSize} />,
  layers: { ".ui-spinner": { drawing: true } },
});
