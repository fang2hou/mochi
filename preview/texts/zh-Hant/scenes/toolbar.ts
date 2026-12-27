import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    bar: "格式",
    bold: "粗體",
    italic: "斜體",
    underline: "底線",
    strike: "刪除線",
    list: "清單",
    link: "連結",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/toolbar")>;
