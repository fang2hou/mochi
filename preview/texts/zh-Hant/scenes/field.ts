import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "電子郵件",
    hint: "用於寄送收據",
    error: "少了「.com」嗎？",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/field")>;
