import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shop: "푸른잎책방",
    message: "항상 고마워요",
    giver: "서연",
    currency: "KRW",
    amount: 50000,
    purchase: 18000,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/gift-card")>;
