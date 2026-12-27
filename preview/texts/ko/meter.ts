import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    withLabel: "레이블과 수치 표시",
    tones: "톤",
    tonesNote:
      "정해진 한도 대비 사용량에는 사용량 미터를, 완료를 향해 가는 작업에는 진행률 표시줄을 사용합니다.",
    usage: "사용량",
    scene: "저장 공간",
    sceneNote: "항목마다 50GB 한도가 적용됩니다.",
    audio: "녹음 파일",
    attached: "첨부 파일",
    exported: "내보낸 파일",
  },
} satisfies FurtherTexts<typeof import("../../demos/meter")>;
