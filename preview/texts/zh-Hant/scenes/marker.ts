import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { before: "明天見！", day: "今天", after: "早安！" },
} satisfies FurtherTexts<typeof import("../../../scenes/marker")>;
