import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    arrow: "좁은 컨테이너",
    stacked: "세로 배치",
    basicNote: "",
    arrowNote:
      "자리가 좁아지면 보조 버튼이 화살표로 줄어들고, 호버하거나 포커스하면 레이블이 나타납니다.",
    back: "목록으로",
    start: "회의 시작",
    scene: "카드 안 배치",
    prepare: "회의 준비 완료",
    prepareText:
      "안건이 8개 등록되어 있습니다. 회의가 시작된 뒤에도 안건을 추가할 수 있습니다.",
    width: "너비 변경",
  },
} satisfies FurtherTexts<typeof import("../../demos/button-pair")>;
