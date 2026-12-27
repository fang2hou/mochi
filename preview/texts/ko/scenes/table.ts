import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    month: "월",
    orders: "주문",
    sales: "매출",
    months: ["9월", "10월", "11월", "12월"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/table")>;
