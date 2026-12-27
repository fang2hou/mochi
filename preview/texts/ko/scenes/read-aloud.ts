import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["내일 ", "날씨가 ", "맑다고 ", "해요."],
} satisfies FurtherTexts<typeof import("../../../scenes/read-aloud")>;
