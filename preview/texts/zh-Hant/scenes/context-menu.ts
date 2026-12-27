import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    file: "座位表.pdf",
    open: "開啟",
    copy: "複製",
    print: "列印",
    remove: "刪除",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/context-menu")>;
