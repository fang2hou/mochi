import { Badge } from "../../../registry/ui/badge";
import { Button } from "../../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../registry/ui/card";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "Card",
  code: '<Card size="{size}"{outlined ? " outlined" : ""}><CardHeader><CardTitle>{title}</CardTitle></CardHeader>…</Card>',
  root: ".ui-card",
  variants: { size: ["regular", "large"], outlined: yesOrNo },
  width: 400,
  isOnDesk: () => true,
  recognise: (element) => ({
    size: element.matches(".ui-card--large") ? "large" : "regular",
    outlined: String(element.hasAttribute("data-outlined")),
  }),
  render: ({ size, outlined }) => (
    <Card size={size as "regular" | "large"} outlined={outlined === "true"}>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">Active</Badge>}>
          Office lease
        </CardTitle>
        <CardDescription>Renews on March 12</CardDescription>
        <CardActions>
          <Button tone="secondary" size="small">
            Edit
          </Button>
        </CardActions>
      </CardHeader>
      <div>Two floors on Harbor Street, with parking for six.</div>
      <CardFooter>
        <Button tone="ghost">Decline</Button>
        <Button tone="primary">Renew</Button>
      </CardFooter>
    </Card>
  ),
  layers: {
    ".ui-card": { width: "fixed" },
    ".ui-card__header": {
      column: {
        name: "words",
        of: [".ui-card__title-row", ".ui-card__description"],
      },
    },
    ".ui-card__title": { text: "title" },
    ".ui-card__title-row > .ui-badge": { shown: "badge" },
    ".ui-card__description": { text: "description", shown: "description" },
    ".ui-card__actions": { name: "actions", shown: "actions" },
    ".ui-card__header + div": { name: "content", slot: "children" },
    ".ui-card__footer": { name: "footer", shown: "footer" },
  },
});
