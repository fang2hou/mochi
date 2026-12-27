import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["짧게 줄여 주세요", "영어로 바꿔 주세요", "메일로 바꿔 주세요"],
} satisfies FurtherTexts<typeof import("../../../scenes/suggestion")>;
