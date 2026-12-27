import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    inbox: "收件匣",
    today: "今天",
    minutes: "會議記錄",
    members: "成員",
    starred: "已加星號",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/sidebar")>;
