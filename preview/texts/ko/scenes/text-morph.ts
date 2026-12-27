import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { sales: "이번 달 매출", before: "₩421,800", after: "₩438,650" },
} satisfies FurtherTexts<typeof import("../../../scenes/text-morph")>;
