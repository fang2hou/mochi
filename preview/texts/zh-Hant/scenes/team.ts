import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    a: "陳品妤",
    b: "張語晴",
    c: "周哲瑋",
    d: "林冠宇",
    three: "3 人",
    four: "4 人",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/team")>;
