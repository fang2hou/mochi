import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "要寄給所有人嗎？",
    text: "將寄送電子郵件給 128 位成員。",
    cancel: "取消",
    send: "寄出",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dialog")>;
