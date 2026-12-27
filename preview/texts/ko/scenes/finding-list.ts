import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "통화에서 추출",
    wish: "요청",
    limit: "조건",
    question: "미확인",
    window: "창가 자리 책상",
    budget: "최대 250만 원",
    dog: "반려견 동반 가능?",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/finding-list")>;
