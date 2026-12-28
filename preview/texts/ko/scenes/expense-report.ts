import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    dinner: "고객사 만찬",
    missing: "미첨부",
    attached: "첨부됨",
    currency: "KRW",
    rate: 1000,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/expense-report")>;
