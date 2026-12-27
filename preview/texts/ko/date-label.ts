import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    sizes: "크기",
    withYear: "연도 포함",
    langs: "언어와 크기",
    langsNote: "",
    weekday: "요일 너비 맞춤",
    weekdayNote:
      "요일 배지 너비가 모두 같아 여러 날짜를 세로로 쌓아도 줄이 깔끔하게 맞습니다.",
    scene: "회의 일정",
    sceneNote: "",
    first: "V2 출시 킥오프",
    second: "월간 실적 리뷰",
    third: "2분기 채용 점검",
    fourth: "연말 결산 회의",
  },
} satisfies FurtherTexts<typeof import("../../demos/date-label")>;
