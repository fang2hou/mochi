import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    sales: "이번 주 매출",
    currency: "KRW",
    rate: 1000,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dashboard")>;
