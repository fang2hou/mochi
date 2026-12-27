import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    home: "首頁",
    levels: ["業務部", "客戶", "2026 年"],
    page: "秋季商展",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/breadcrumb")>;
