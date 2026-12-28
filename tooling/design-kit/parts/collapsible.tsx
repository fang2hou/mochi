import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../../registry/ui/collapsible";
import { describePart, pressStates, yesOrNo } from "../description";

export default describePart(
  {
    component: "CollapsibleTrigger",
    code: "<CollapsibleTrigger trailing={trailing}>{children}</CollapsibleTrigger>",
    root: ".ui-collapsible__trigger",
    variants: { open: yesOrNo, state: pressStates },
    width: 320,
    recognise: (element) => ({
      open: String(element.matches("[data-panel-open]")),
    }),
    render: ({ open, state }) => (
      <Collapsible open={open === "true"} disabled={state === "disabled"}>
        <CollapsibleTrigger trailing="3">Attendees</CollapsibleTrigger>
        <CollapsiblePanel>Maya Reed</CollapsiblePanel>
      </Collapsible>
    ),
    layers: {
      ".ui-collapsible__trigger": { width: "fixed" },
      ".ui-collapsible__label": { text: "children" },
      ".ui-collapsible__trailing": { text: "trailing", shown: "trailing" },
    },
  },
  {
    component: "Collapsible",
    code: "<Collapsible><CollapsibleTrigger>…</CollapsibleTrigger><CollapsiblePanel>…</CollapsiblePanel></Collapsible>",
    root: ".ui-collapsible",
    variants: { open: ["true", "false"], framed: yesOrNo },
    omit: ({ open, framed }) => open === "false" && framed === "true",
    width: 320,
    render: ({ open, framed }) => (
      <Collapsible open={open === "true"}>
        <CollapsibleTrigger trailing="3">Attendees</CollapsibleTrigger>
        <CollapsiblePanel framed={framed === "true"}>
          Maya Reed, Owen Clarke and Ines Duarte
        </CollapsiblePanel>
      </Collapsible>
    ),
    layers: { ".ui-collapsible__content": { name: "panel", slot: "children" } },
  },
);
