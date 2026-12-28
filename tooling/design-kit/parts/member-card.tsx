import { MemberCard } from "../../../registry/ui/member-card";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "MemberCard",
  code: '<MemberCard name="{name}" level="{level}" points={1240} number="…" />',
  root: ".ui-member-card",
  variants: { content: ["points", "stamps", "balance"], open: yesOrNo },
  omit: ({ content, open }) => open === "true" && content !== "points",
  width: 280,
  restsAfter: 900,
  sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-till-card[data-open] .ui-till-card__slip { inset-block-start: var(--card-height) !important; height: var(--slip-height) !important; }
    [data-cell] .ui-member-card__stamp:not([data-got]) > * { display: none !important; }
    [data-cell] .ui-member-card__stamps { justify-content: start !important; column-gap: 5.5cqw; }
    [data-cell] .ui-member-card:not(.ui-member-card--grows) .ui-member-card__name { translate: none !important; margin-inline-start: 12.4cqw; }
    [data-cell] .ui-card-face__side { box-shadow: var(--shadow-floating) !important; }
    [data-cell] .ui-card-face[data-size="mini"] .ui-card-face__side { box-shadow: none !important; }
    [data-cell] .ui-member-card__head { font-size: var(--text-note) !important; line-height: var(--leading-note) !important; }
    [data-cell] .ui-member-card__level { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-member-card__label { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-member-card__figure { font-size: var(--text-figure) !important; line-height: var(--leading-figure) !important; }
    [data-cell] .ui-member-card__unit { font-size: var(--text-label) !important; line-height: var(--leading-label) !important; }
    [data-cell] .ui-member-card__worth { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-member-card__note { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-till-card__number.ui-button { font-size: var(--text-heading) !important; line-height: var(--leading-heading) !important; }`,
  render: ({ content, open }) => (
    <MemberCard
      name="Corner Bakery"
      level={content === "points" ? "Silver" : undefined}
      locale="en-US"
      number="2048117730"
      open={open === "true"}
      {...(content === "points" && {
        points: 1240,
        worth: 12,
        currency: "USD",
        next: { name: "Gold", left: "260 points", share: 0.8 },
      })}
      {...(content === "stamps" && {
        stamps: { got: 6, of: 10 },
        note: "Tenth coffee is on the house",
      })}
      {...(content === "balance" && {
        balance: 45,
        currency: "USD",
        note: "Points expire in March",
      })}
    />
  ),
  layers: {
    ".ui-member-card__name": { text: "name" },
    ".ui-member-card__level": { text: "level", shown: "level" },
    ".ui-member-card__label": { text: "label" },
    ".ui-member-card__figure": { text: "figure" },
    ".ui-member-card__worth": { text: "worth", shown: "worth" },
    ".ui-member-card__stamp": { width: "fixed", height: "fixed" },
    ".ui-member-card__note": { text: "note", shown: "note" },
    ".ui-till-card__number": { inPlace: true },
    ".ui-till-card__code": {
      name: "code",
      drawing: true,
      width: "fixed",
      height: "fixed",
    },
  },
});
