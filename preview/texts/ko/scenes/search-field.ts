import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "로고",
    files: ["로고 시안", "로고 흰색 배경", "로고 견적서"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/search-field")>;
