import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    customer: "客戶",
    amount: "金額",
    rows: [
      ["樟樹書房", "NT$39,200"],
      ["松柏診所", "NT$89,400"],
      ["港都印刷", "NT$18,600"],
      ["澄湖旅店", "NT$27,500"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/data-table")>;
