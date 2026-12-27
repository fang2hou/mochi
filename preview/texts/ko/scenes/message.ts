import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { words: "준비됐어요!", good: "좋아요" },
} satisfies FurtherTexts<typeof import("../../../scenes/message")>;
