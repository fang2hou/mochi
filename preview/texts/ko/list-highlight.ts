import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    current: "선택된 행 포함",
    currentNote:
      "리스트 컨테이너의 맨 앞에 ListHighlight를 두면 호버와 선택된 행 배경이 함께 움직입니다.",
    hover: "호버 전용",
    hoverNote:
      "선택 상태를 넘기지 않으면 포인터 호버 배경으로만 쓸 수 있습니다.",
    periods: "기간",
    today: "오늘",
    yesterday: "어제",
    week: "최근 1주일",
    month: "최근 1개월",
    all: "전체 기간",
  },
} satisfies FurtherTexts<typeof import("../../demos/list-highlight")>;
