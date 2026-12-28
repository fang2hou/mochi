import { Button } from "../../../registry/ui/button";
import { Tooltip } from "../../../registry/ui/tooltip";
import { describePart } from "../description";

export default describePart({
  component: "Tooltip",
  code: '<Tooltip label="{label}"><Button>…</Button></Tooltip>',
  root: ".ui-tooltip",
  variants: {},
  about:
    "One line about a control, 8 px below it. It has no arrow. Longer than 280 px it breaks.",
  render: (_, cell) => (
    <Tooltip open label="Archive" shortcut="⌘E" container={cell}>
      <Button tone="secondary">Archive</Button>
    </Tooltip>
  ),
  layers: {
    ".ui-tooltip": { text: "label" },
    ".ui-tooltip__shortcut": { text: "shortcut", shown: "shortcut" },
  },
});
