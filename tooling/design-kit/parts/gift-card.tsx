import {
  GiftCard,
  type GiftCardLook,
  GiftCardDesignPicker,
} from "../../../registry/ui/gift-card";
import { describePart, yesOrNo } from "../description";

const looks = ["plain", "mochi", "ribbon", "dots"] as const;
const ignore = () => undefined;

export default describePart(
  {
    component: "GiftCard",
    code: '<GiftCard amount={50} balance={32} currency="USD" look="{look}" number="…" />',
    root: ".ui-gift-card",
    variants: { look: looks, used: yesOrNo, open: yesOrNo },
    omit: ({ look, used, open }) =>
      open === "true" && (look !== "plain" || used === "true"),
    rows: ["used", "open"],
    width: 280,
    restsAfter: 900,
    sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-till-card[data-open] .ui-till-card__slip { inset-block-start: var(--card-height) !important; height: var(--slip-height) !important; }
    [data-cell] .ui-gift-card__left[data-used]::before { width: calc(var(--left) * 100%); translate: none !important; }
    [data-cell] .ui-card-face__side { box-shadow: var(--shadow-floating) !important; }
    [data-cell] .ui-card-face[data-size="mini"] .ui-card-face__side { box-shadow: none !important; }
    [data-cell] .ui-gift-card__head { font-size: var(--text-note) !important; line-height: var(--leading-note) !important; }
    [data-cell] .ui-gift-card__message { font-size: var(--text-label) !important; line-height: var(--leading-label) !important; }
    [data-cell] .ui-gift-card__from { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-gift-card__label { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-gift-card__figure { font-size: var(--text-figure) !important; line-height: var(--leading-figure) !important; }
    [data-cell] .ui-gift-card__until { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-till-card__number.ui-button { font-size: var(--text-heading) !important; line-height: var(--leading-heading) !important; }`,
    recognise: (element) => ({
      look:
        element
          .querySelector(".ui-gift-card__drawing")
          ?.getAttribute("data-look") ?? "plain",
      open: String(element.hasAttribute("data-open")),
    }),
    render: ({ look, used, open }) => (
      <GiftCard
        amount={50}
        balance={used === "true" ? 32 : 50}
        currency="USD"
        locale="en-US"
        look={look as GiftCardLook}
        number="8241096530172846"
        from="Sam"
        message="Happy birthday"
        until="Until December 2027"
        open={open === "true"}
      />
    ),
    layers: {
      ".ui-gift-card__drawing": {
        name: "drawing",
        drawing: true,
        width: "fixed",
        height: "fixed",
      },
      ".ui-gift-card__name": { text: "name" },
      ".ui-gift-card__message": { text: "message", shown: "message" },
      ".ui-gift-card__from": { text: "from", shown: "from" },
      ".ui-gift-card__until": { text: "until", shown: "until" },
      ".ui-till-card__number": { inPlace: true },
      ".ui-till-card__code": {
        name: "code",
        drawing: true,
        width: "fixed",
        height: "fixed",
      },
    },
  },
  {
    component: "GiftCardDesignPicker",
    code: "<GiftCardDesignPicker value={look} onValueChange={setLook} />",
    root: ".ui-gift-looks",
    variants: { value: looks },
    sheet: `
      [data-cell] * { transition: none !important; }
    [data-cell] .ui-card-face__side { box-shadow: var(--shadow-floating) !important; }
    [data-cell] .ui-card-face[data-size="mini"] .ui-card-face__side { box-shadow: none !important; }`,
    render: ({ value }) => (
      <GiftCardDesignPicker
        value={value as GiftCardLook}
        onValueChange={ignore}
      />
    ),
    layers: {
      ".ui-gift-card__drawing": {
        name: "drawing",
        drawing: true,
        width: "fixed",
        height: "fixed",
      },
    },
  },
);
