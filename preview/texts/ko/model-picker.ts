import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "모델만 선택",
    effort: "모델과 추론 강도",
    effortNote:
      "선택값이 바뀌어도 트리거 너비가 고정되어 옆에 있는 버튼이 밀리지 않습니다.",
    disabled: "비활성화",
    standard: "표준",
    standardNote: "일반적인 업무용",
    fast: "빠름",
    fastNote: "짧은 질문에 즉각 답변",
    deep: "심층",
    deepNote: "복잡한 작업에 시간을 더 들여 처리",
    short: "낮음",
    shortNote: "지체 없이 바로 답변",
    medium: "보통",
    mediumNote: "필요한 만큼 충분히 추론",
    long: "높음",
    longNote: "까다로운 문제를 거듭 검증",
  },
} satisfies FurtherTexts<typeof import("../../demos/model-picker")>;
