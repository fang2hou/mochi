import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    paid: "計費週期",
    monthly: "月繳",
    yearly: "年繳",
    each: "每人每月",
    currency: "TWD",
    rate: 30,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/pricing-plans")>;
