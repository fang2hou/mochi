import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本",
    reduced: "優惠價",
    reducedNote:
      "螢幕閱讀器會區分現價與原價，若法規要求特定用語可設定beforeLabel。",
    from: "起始價格",
    per: "單位價格",
    perMonth: "每月",
    perWeight: "每100公克",
    coffee: "咖啡豆（250公克）",
    sizes: "尺寸",
    plan: "月繳與年繳",
    period: "計費週期",
    monthly: "月繳",
    yearly: "年繳",
    currency: "TWD",
    low: 1280,
    high: 1680,
    bag: 450,
    weight: 180,
    seat: 360,
    seatYearly: 300,
  },
} satisfies FurtherTexts<typeof import("../../demos/price")>;
