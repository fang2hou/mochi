import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { words: "整理好了！", good: "有幫助" },
} satisfies FurtherTexts<typeof import("../../../scenes/message")>;
