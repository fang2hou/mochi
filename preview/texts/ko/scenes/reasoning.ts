import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    took: "추론 시간",
    thought: "총 12명 참석.\n6인용 테이블 두 개를\n붙일 수 있는지 확인.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/reasoning")>;
