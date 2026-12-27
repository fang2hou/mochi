import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    currency: "KRW",
    balance: 18500,
    fare: 1550,
    from: "시청",
    to: "을지로입구",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/transit-card")>;
