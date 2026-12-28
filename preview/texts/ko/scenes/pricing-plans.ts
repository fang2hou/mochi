import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    paid: "결제 주기",
    monthly: "월간",
    yearly: "연간",
    each: "1인당 매월",
    currency: "KRW",
    rate: 1000,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/pricing-plans")>;
