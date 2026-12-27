import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shop: "新南書局",
    message: "謝謝你這陣子的照顧",
    giver: "品妤",
    currency: "TWD",
    amount: 1000,
    purchase: 380,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/gift-card")>;
