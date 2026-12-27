import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["寄信通知大家", "訂午餐便當", "預約會議室"],
} satisfies FurtherTexts<typeof import("../../../scenes/message-queue")>;
