import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    centred: "선택 작업 바",
    centredNote:
      "framed를 전달하면 작업 버튼들이 하나의 떠 있는 바 안에 묶입니다.",
    selection: "선택 작업",
    backButton: "뒤로 가기 버튼",
    three: "3개 선택됨",
    move: "이동",
    remove: "삭제",
    clear: "선택 해제",
    back: "목록으로",
  },
} satisfies FurtherTexts<typeof import("../../demos/action-bar")>;
