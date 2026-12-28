import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    report: "주간 보고서",
    invoices: "청구서 대조",
    travel: "출장 신청",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/skills")>;
