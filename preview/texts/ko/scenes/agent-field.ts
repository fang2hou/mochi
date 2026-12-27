import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    phone: "전화번호",
    value: "555-0178",
    other: "555-0173",
    asks: "끝자리가 8인가요, 3인가요?",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/agent-field")>;
