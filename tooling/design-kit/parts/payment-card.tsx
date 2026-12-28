import {
  PaymentCard,
  type PaymentNetwork,
} from "../../../registry/ui/payment-card";
import { describePart, yesOrNo } from "../description";

const networks = ["none", "visa", "mastercard", "amex"] as const;

const numbers: Readonly<Record<string, string>> = {
  none: "",
  visa: "4111111111111111",
  mastercard: "5500000000000004",
  amex: "340000000000009",
};

export default describePart({
  component: "PaymentCard",
  code: '<PaymentCard number={number} name="{name}" expiry="0829" />',
  root: ".ui-payment-card",
  variants: {
    size: ["regular", "mini"],
    network: networks,
    side: ["front", "back"],
    expired: yesOrNo,
  },
  omit: ({ size, network, side, expired }) =>
    (side === "back" &&
      (size !== "regular" || network !== "visa" || expired === "true")) ||
    (expired === "true" && (size !== "regular" || network !== "visa")) ||
    (size === "mini" && network === "amex"),
  rows: ["size", "side"],
  width: 280,
  restsAfter: 900,
  sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-payment-card__marks { inset: 0 !important; }
    [data-cell] .ui-payment-card__network { display: contents !important; }
    [data-cell] .ui-payment-card__sign { top: calc(12.6cqw - var(--row) / 2) !important; right: 7cqw !important; }
    [data-cell] .ui-payment-card__full { top: calc(12.6cqw - var(--tall) * 0.5cqw) !important; right: 7cqw !important; }
    [data-cell] .ui-payment-card__digit::before { display: none !important; }
    [data-cell] .ui-payment-card__digit:is(:not([data-filled]), [data-hidden]) > span { display: block !important; position: absolute; left: calc(50% - 0.16em); top: calc(50% - 0.16em); width: 0.32em; height: 0.32em; translate: none !important; scale: none !important; opacity: 1 !important; border-radius: 50%; background: var(--face-dent); }
    [data-cell] .ui-payment-card__digit[data-hidden] > span { background: var(--face-ink); }
    [data-cell] .ui-card-face[data-turned] .ui-card-face__body,
    [data-cell] .ui-card-face__side--back { transform: none !important; }
    [data-cell] .ui-payment-card__slash { rotate: none !important; }
    [data-cell] .ui-card-face__side { box-shadow: var(--shadow-floating) !important; }
    [data-cell] .ui-card-face[data-size="mini"] .ui-card-face__side { box-shadow: none !important; }
    [data-cell] .ui-payment-card__number { font-size: var(--text-title) !important; line-height: var(--leading-title) !important; }
    [data-cell] .ui-payment-card__name { font-size: var(--text-note) !important; line-height: var(--leading-note) !important; }
    [data-cell] .ui-payment-card__expiry-label { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-payment-card__code-label { font-size: var(--text-tiny) !important; line-height: var(--leading-tiny) !important; }
    [data-cell] .ui-payment-card__date { font-size: var(--text-body) !important; line-height: var(--leading-body) !important; }
    [data-cell] .ui-payment-card__code { font-size: var(--text-subtitle) !important; line-height: var(--leading-subtitle) !important; }`,
  recognise: (element) => ({
    size: element.getAttribute("data-size") ?? "regular",
    network: element.getAttribute("data-network") ?? "none",
    expired: String(element.hasAttribute("data-expired")),
  }),
  render: ({ size, network, side, expired }) => (
    <div style={{ width: size === "mini" ? undefined : 320 }}>
      <PaymentCard
        size={size as "regular" | "mini"}
        number={numbers[network ?? "none"]}
        network={network === "none" ? undefined : (network as PaymentNetwork)}
        name="JORDAN AVERY"
        expiry="0829"
        code="123"
        expired={expired === "true"}
        focus={side === "back" ? "code" : undefined}
      />
    </div>
  ),
  layers: {
    ".ui-payment-card__name > *": { text: "name" },
    ".ui-payment-card__expiry-label": { text: "expiry label" },
    ".ui-payment-card__ending": { text: "ending" },
    ".ui-payment-card__chip": {
      name: "chip",
      drawing: true,
      width: "fixed",
      height: "fixed",
    },
    ".ui-payment-card__sign": {
      drawing: true,
      width: "fixed",
      height: "fixed",
    },
    ".ui-payment-card__full": {
      drawing: true,
      width: "fixed",
      height: "fixed",
    },
    ".ui-payment-card__mark": {
      drawing: true,
      width: "fixed",
      height: "fixed",
    },
  },
});
