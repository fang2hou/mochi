import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "사무실 이전",
    steps: ["이사업체 선정", "짐 포장", "거래처 안내"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/plan")>;
