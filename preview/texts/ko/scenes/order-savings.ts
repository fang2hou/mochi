import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    points: "태성포인트",
    gift: "기프트카드",
    currency: "KRW",
    total: 38000,
    byPoints: 3200,
    byGift: 20000,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/order-savings")>;
