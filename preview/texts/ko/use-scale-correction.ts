import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    compared: "적용 전후 비교",
    corners: "모서리 둥글기 유지",
    cornersNote:
      "크기가 늘어나는 Motion 서피스에만 훅을 적용해 모서리를 둥글게 유지하고, 텍스트는 별도 레이어로 위에 올리세요.",
    with: "적용",
    without: "미적용",
    toggle: "전환",
    glide: "앞뒤 가장자리 이동",
    glideNote:
      "한쪽 끝이 먼저 나아가며 박스가 늘어나는 동안에도 모서리가 찌그러지지 않습니다.",
    move: "이동",
    candidate: "검토 필요",
    candidateText:
      "견적 유효기간이 고객사 요청과 다릅니다. 발송 전에 담당자에게 먼저 확인해 주세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/use-scale-correction")>;
