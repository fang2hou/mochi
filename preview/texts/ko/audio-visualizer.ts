import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    silent: "무음",
    quiet: "작은 소리",
    loud: "큰 소리",
    slider: "슬라이더 연동",
    scene: "말하기 반응",
    sceneNote:
      "음량에 따라 가운데부터 바깥쪽으로 막대가 움직이고 조용할 때는 평평하게 멈춥니다. 동작 줄이기 설정이 켜져 있으면 고정된 막대 하나로 표시됩니다.",
    speak: "말하기",
    states: "음량 단계",
    level: "음량",
  },
} satisfies FurtherTexts<typeof import("../../demos/audio-visualizer")>;
