import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    period: "기간 선택",
    periodNote:
      'mode="range"를 지정하면 하나의 입력란에 시작일과 종료일을 함께 담습니다.',
    reporting: "집계 기간",
    openEnd: "종료일 미정 기간",
    basic: "기본",
    empty: "비어 있는 상태",
    kept: "지우기 버튼 숨김",
    bounds: "선택 가능 기간 제한",
    keptNote: "clearable={false}를 전달하면 지우기 버튼이 나타나지 않습니다.",
    boundsNote: "12월 7일부터 12월 25일까지만 선택할 수 있습니다.",
    langs: "다국어 표기",
    langsNote:
      "날짜 형식과 요일, 버튼 레이블은 페이지 언어 설정에 맞춰 바뀝니다.",
    disabled: "비활성화",
    due: "마감일",
    sceneNote:
      "날짜 선택 두 개를 연결해 종료일이 시작일보다 앞서지 못하도록 제한한 예시입니다.",
    start: "시작일",
    end: "종료일",
    open: "미정",
  },
} satisfies FurtherTexts<typeof import("../../demos/date-picker")>;
