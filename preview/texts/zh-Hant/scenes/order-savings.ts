import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    points: "惠家點數",
    gift: "禮物卡",
    currency: "TWD",
    total: 1280,
    byPoints: 320,
    byGift: 500,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/order-savings")>;
