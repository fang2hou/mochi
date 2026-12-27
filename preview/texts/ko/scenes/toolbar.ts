import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bar: "서식",
    bold: "굵게",
    italic: "기울임꼴",
    underline: "밑줄",
    strike: "취소선",
    list: "목록",
    link: "링크",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toolbar")>;
