import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { before: "내일 봬요!", day: "오늘", after: "좋은 아침이에요!" },
} satisfies FurtherTexts<typeof import("../../../scenes/marker")>;
