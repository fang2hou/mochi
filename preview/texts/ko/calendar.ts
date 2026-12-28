import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    period: "기간 선택",
    periodNote: "시작일과 종료일을 모두 선택하면 onChange가 호출됩니다.",
    booked: "요금과 예약된 날짜",
    bookedNote:
      'unit="nights"를 설정하면 숙박 종료일로 unavailable 날짜를 선택할 수 있으며, dayNote로 요금을 표시합니다.',
    weekday: "13만원",
    weekend: "17만원",
    limits: "선택 가능한 날짜",
    basic: "기본",
    basicNote:
      "월 이름, 한 주의 시작 요일, 주말 및 휴일 표시는 페이지 언어 설정을 자동으로 따릅니다.",
    limitsNote:
      "향후 2주처럼 지정한 기간 안의 날짜만 고르도록 제한할 수 있습니다.",
    noClear: "지우기 버튼 숨김",
    locales: "개별 로케일 지정",
    localesNote:
      "페이지의 다른 영역과 다른 언어나 지역 형식으로 보여 줘야 할 때만 locale을 직접 전달하세요.",
    locale: "언어와 지역",
    date: "날짜",
  },
} satisfies FurtherTexts<typeof import("../../demos/calendar")>;
