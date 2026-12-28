import { Badge } from "../../../registry/ui/badge";
import { Button } from "../../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardLink,
  CardMedia,
  CardTitle,
} from "../../../registry/ui/card";
import { describePart, yesOrNo } from "../description";

export default describePart(
  {
    component: "Card",
    code: '<Card size="{size}"{outlined ? " outlined" : ""}><CardHeader><CardTitle>{title}</CardTitle></CardHeader>…</Card>',
    root: ".ui-card:not(:has(> .ui-card__media))",
    variants: { size: ["regular", "large", "small"], outlined: yesOrNo },
    width: 400,
    isOnDesk: () => true,
    recognise: (element) => ({
      size: element.matches(".ui-card--large")
        ? "large"
        : element.matches(".ui-card--small")
          ? "small"
          : "regular",
      outlined: String(element.hasAttribute("data-outlined")),
    }),
    render: ({ size, outlined }) => (
      <Card
        size={size as "regular" | "large" | "small"}
        outlined={outlined === "true"}
      >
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
  },
  {
    component: "MediaCard",
    code: '<Card size="{size}" outlined><CardMedia ratio={4 / 3}>…</CardMedia><CardTitle><CardLink href="…">{title}</CardLink></CardTitle>…</Card>',
    root: ".ui-card:has(> .ui-card__media)",
    variants: { size: ["small", "regular"], state: ["rest", "hover", "focus"] },
    omit: ({ size, state }) => size !== "small" && state !== "rest",
    width: 240,
    isOnDesk: () => true,
    target: ".ui-card__link",
    sheet: `
    [data-cell] .ui-card__media { position: absolute; inset: 1px 1px auto; margin: 0; }
    [data-cell] .ui-card:has(> .ui-card__media) { padding-top: calc(180px + var(--space-2) + var(--space-6)); }
    [data-cell] .ui-card--small:has(> .ui-card__media) { padding-top: calc(180px + var(--space-2) + var(--space-3)); }
    [data-cell] .ui-card:has(.ui-card__link:focus-visible) { outline: 2px solid var(--color-accent-ink); outline-offset: 2px; }
    [data-cell] .ui-card__link::after { outline: none !important; }`,
    recognise: (element) => ({
      size: element.matches(".ui-card--small") ? "small" : "regular",
    }),
    render: ({ size }) => (
      <Card size={size as "small" | "regular"} outlined>
        <CardMedia>
          <span />
        </CardMedia>
        <CardTitle>
          <CardLink href="#">Linen shirt</CardLink>
        </CardTitle>
        <div>Three colors</div>
      </Card>
    ),
    layers: {
      ".ui-card": { width: "fixed" },
      ".ui-card__media": { name: "picture", slot: "picture" },
      ".ui-card__title": { text: "title", width: "fill" },
      ".ui-card__title + div": { name: "content", slot: "children" },
    },
  },
);
