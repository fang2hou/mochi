import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "다른 머그컵이 도착했습니다.",
    answer: "맞는 제품으로 다시 발송했습니다.",
    customer: "박서연",
    me: "김도윤",
    waiting: "답변 대기",
    solved: "해결 완료",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/support-request")>;
