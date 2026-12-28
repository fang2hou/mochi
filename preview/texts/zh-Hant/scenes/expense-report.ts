import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    dinner: "客戶餐敘",
    missing: "缺收據",
    attached: "已附收據",
    currency: "TWD",
    rate: 30,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/expense-report")>;
