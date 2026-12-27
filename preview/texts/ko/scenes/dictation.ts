import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    words: ["서연 님께 ", "조금 늦는다고 ", "전해 주세요"],
    stop: "취소",
    keep: "유지",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dictation")>;
