import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    points: "Points Mirabelle",
    gift: "Carte cadeau",
    currency: "EUR",
    total: 48,
    byPoints: 6.4,
    byGift: 25,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/order-savings")>;
