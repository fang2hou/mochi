import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    a: "김서연",
    b: "이하윤",
    c: "정우진",
    d: "박지훈",
    three: "3명",
    four: "4명",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/team")>;
