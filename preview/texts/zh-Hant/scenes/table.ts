import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    month: "月份",
    orders: "訂單",
    sales: "營收",
    months: ["9月", "10月", "11月", "12月"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/table")>;
