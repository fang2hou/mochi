import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    scene: "상태 변화",
    sceneNote:
      "듣는 동안에는 흰색을 유지하고, 생각할 때는 위를 올려다보며, 말할 때는 테마 강조 색상으로 바뀌어 입을 움직입니다.",
    connecting: "연결 중",
    listening: "듣는 중",
    thinking: "생각 중",
    speaking: "말하는 중",
    states: "상태",
    muted: "음소거",
    atRest: "대기",
    sizes: "크기",
  },
} satisfies FurtherTexts<typeof import("../../demos/voice-avatar")>;
