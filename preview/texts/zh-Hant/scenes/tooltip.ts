import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    reply: "回覆",
    archive: "封存",
    star: "星號",
    remove: "刪除",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/tooltip")>;
