import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    combined: "키 조합",
    one: "단일 키",
    scene: "단축키 목록",
    sceneNote:
      "mod를 지정하면 Apple 기기에서는 ⌘로, 그 외 환경에서는 Ctrl로 표시됩니다.",
    open: "검색 열기",
    undo: "실행 취소",
    redo: "다시 실행",
    up: "문단 위로 이동",
    close: "닫기",
  },
} satisfies FurtherTexts<typeof import("../../demos/kbd")>;
