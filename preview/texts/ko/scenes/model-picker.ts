import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    levels: [
      ["빠름", "신속한 답변"],
      ["표준", "일상적인 업무"],
      ["심층", "까다로운 질문"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/model-picker")>;
