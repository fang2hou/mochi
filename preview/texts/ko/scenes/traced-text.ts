import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    statement: "6월 3일에 오픈합니다.",
    source: "회의",
    before: "좋습니다, ",
    words: "6월 3일 오픈",
    after: "으로 하죠!",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/traced-text")>;
