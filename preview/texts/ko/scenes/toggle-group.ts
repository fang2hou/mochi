import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    word: "수고하셨습니다",
    group: "글자 서식",
    bold: "굵게",
    italic: "기울임꼴",
    underline: "밑줄",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toggle-group")>;
