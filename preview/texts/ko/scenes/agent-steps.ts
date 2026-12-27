import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: ["초대장 발송", "명단 확인", "자리 배치"],
    now: "명찰 인쇄 중",
    then: "명찰 인쇄 완료",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/agent-steps")>;
