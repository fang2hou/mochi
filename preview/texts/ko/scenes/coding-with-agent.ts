import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    failed: "테스트 1개 실패",
    fixed: "반올림을 고쳤어요",
    now: "다시 테스트하는 중",
    then: "테스트 모두 통과",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/coding-with-agent")>;
