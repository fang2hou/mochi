import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    badge: "사원증 분실",
    badgeAnswer: "안내 데스크에 문의하세요.",
    leave: "연차 신청",
    leaveAnswer: "하루 전까지 올려 주세요.",
    costs: "출장비 정산",
    costsAnswer: "급여일에 합산 지급됩니다.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/accordion")>;
