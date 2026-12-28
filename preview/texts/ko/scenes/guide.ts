import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    question: "도움이 되었나요?",
    thanks: "고맙습니다",
    next: "다음",
    nextPage: "환불 처리",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/guide")>;
