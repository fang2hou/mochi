import { Kbd, Shortcut } from "../../../registry/ui/kbd";
import { describePart } from "../description";

export default describePart(
  {
    component: "Kbd",
    code: "<Kbd>{children}</Kbd>",
    root: ".ui-kbd",
    variants: {},
    render: () => <Kbd>K</Kbd>,
    layers: { ".ui-kbd": { text: "children" } },
  },
  {
    component: "Shortcut",
    code: '<Shortcut keys={["mod", "k"]} />',
    root: ".ui-shortcut",
    variants: {},
    about: "Keys that are pressed together. Put as many as there are into it.",
    render: () => <Shortcut keys={["mod", "k"]} />,
    layers: { ".ui-shortcut": { slot: "keys" } },
  },
);
