import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    words: ["約在", "星期一", "星期五", ""],
    cancel: "取消",
    send: "傳送",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/message-editor")>;
