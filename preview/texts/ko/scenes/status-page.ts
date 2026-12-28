import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    back: "모두 정상 복구됨",
    strip: "최근 30일",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/status-page")>;
