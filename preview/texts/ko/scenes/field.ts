import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "이메일",
    hint: "영수증 발송용",
    error: "“.com”이 빠지지 않았나요?",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/field")>;
