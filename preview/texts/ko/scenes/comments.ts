import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    comment: "별 400개 세니 버스가 떠나네요.",
    answer: "인용해도 될까요?",
    like: "공감",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/comments")>;
