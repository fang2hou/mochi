import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    own: "커스텀 패널",
    ownNote:
      "Base UI 바깥에서 직접 만든 요소를 Presence로 감싸면 마운트와 언마운트 시 애니메이션이 적용됩니다.",
    panel: "커스텀 패널",
    stays: "퇴장 애니메이션이 끝날 때까지 DOM에 유지됩니다.",
    below: "아래로 열기",
    above: "위로 열기",
    right: "오른쪽으로 열기",
  },
} satisfies FurtherTexts<typeof import("../../demos/presence")>;
