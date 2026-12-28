import { Inbox } from "lucide-react";
import { Button } from "../../../registry/ui/button";
import { EmptyState } from "../../../registry/ui/empty-state";
import { describePart } from "../description";

export default describePart({
  component: "EmptyState",
  code: '<EmptyState icon={Inbox} title="{title}" description="{description text}" actions={<Button>…</Button>} />',
  root: ".ui-empty-state",
  variants: {},
  width: 440,
  // The column says in the file what its centred words say in the browser.
  sheet: "[data-cell] .ui-empty-state__text { align-items: center; }",
  render: () => (
    <EmptyState
      icon={Inbox}
      title="No requests yet"
      description="New requests from your team appear here."
      actions={<Button tone="primary">New request</Button>}
    />
  ),
  layers: {
    ".ui-empty-state": { width: "fixed" },
    ".ui-empty-state__icon": { name: "sign", shown: "icon" },
    ".ui-empty-state__icon > .ui-icon": { name: "icon", swap: "sign icon" },
    ".ui-empty-state__title": { text: "title" },
    ".ui-empty-state__description": {
      text: "description text",
      shown: "description",
    },
    ".ui-empty-state__actions": {
      name: "actions",
      shown: "actions",
      slot: "buttons",
    },
    ".ui-empty-state__actions > .ui-button": { width: "hug" },
  },
});
