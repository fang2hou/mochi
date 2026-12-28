import { Download, Send, X } from "lucide-react";
import { ActionBar, ActionBarText } from "../../../registry/ui/action-bar";
import { Button, IconButton } from "../../../registry/ui/button";
import { Icon } from "../../../registry/ui/icon";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "ActionBar",
  code: '<ActionBar open{framed ? " framed" : ""}>…</ActionBar>',
  root: ".ui-action-bar",
  variants: { framed: yesOrNo },
  about:
    "Buttons at the foot of the window for what is chosen. Framed, they lie on one surface with a count.",
  sheet: `
    [data-cell] .ui-action-bar { position: static !important; margin: 0 !important; translate: none !important; }`,
  recognise: (element) => ({
    framed: String(element.hasAttribute("data-framed")),
  }),
  render: ({ framed }) => (
    <ActionBar framed={framed === "true"}>
      {framed === "true" ? (
        <>
          <ActionBarText>Three selected</ActionBarText>
          <Button tone="ghost" leading={<Icon icon={Download} />}>
            Export
          </Button>
          <Button tone="primary" leading={<Icon icon={Send} />}>
            Send
          </Button>
          <IconButton label="Clear" tone="plain" tooltip={false}>
            <Icon icon={X} />
          </IconButton>
        </>
      ) : (
        <>
          <Button tone="secondary">Save draft</Button>
          <Button tone="primary">Send</Button>
        </>
      )}
    </ActionBar>
  ),
  layers: { ".ui-action-bar": { slot: "children" } },
});
