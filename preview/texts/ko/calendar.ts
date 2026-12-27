import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "월 이름, 한 주의 시작 요일, 주말 및 휴일 표시는 페이지 언어 설정을 자동으로 따릅니다.",
    range: "선택 가능 기간 제한",
    rangeNote:
      "향후 2주처럼 지정한 기간 안의 날짜만 고르도록 제한할 수 있습니다.",
    noClear: "지우기 버튼 숨김",
    locales: "개별 로케일 지정",
    localesNote:
      "페이지의 다른 영역과 다른 언어나 지역 형식으로 보여 줘야 할 때만 locale을 직접 전달하세요.",
    locale: "언어와 지역",
    date: "날짜",
  },
} satisfies FurtherTexts<typeof import("../../demos/calendar")>;
