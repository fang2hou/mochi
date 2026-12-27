import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    scene: "실시간 음성 대화",
    sceneNote:
      "에이전트가 말하는 도중에 끼어들어 말하거나 Esc를 눌러 음성 모드를 끝낼 수 있습니다. 이 데모의 음성은 시뮬레이션입니다.",
    states: "상태",
    statesNote:
      "음성 클라이언트의 실시간 음량과 자막 텍스트를 그대로 연결하세요.",
    names: {
      connecting: "연결 중",
      listening: "듣는 중",
      thinking: "생각 중",
      speaking: "말하는 중",
    },
    question: [["주문한 물품은"], [" 언제쯤", " 어제쯤"], [" 도착하나요?"]],
    answer: ["1월 15일", " 오전에", " 도착할 예정이에요."],
  },
} satisfies FurtherTexts<typeof import("../../demos/voice-conversation")>;
