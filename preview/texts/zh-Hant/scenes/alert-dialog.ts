import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { title: "要刪除這 12 張照片嗎？", cancel: "取消", remove: "刪除" },
} satisfies FurtherTexts<typeof import("../../../scenes/alert-dialog")>;
