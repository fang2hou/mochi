import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    agent: "에이전트",
    subAgent: "서브에이전트",
    thinking: "추론",
    voice: "음성",
    sizes: "크기",
    other: "로고 없는 에이전트",
    otherNote:
      "자체 로고가 없는 에이전트를 다른 제품 로고와 나란히 둘 때 사용합니다.",
    scene: "에이전트 작업 모드",
    write: "다듬기",
    split: "위임",
    think: "추론",
    talk: "대화",
    advice: "사용 가이드",
    adviceDo:
      "AI가 작성한 콘텐츠에는 어디서나 같은 에이전트 아이콘을 사용합니다.",
    adviceDont: "AI 기능마다 반짝이, 로봇, 뇌 아이콘을 섞어 쓰지 않습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-icons")>;
