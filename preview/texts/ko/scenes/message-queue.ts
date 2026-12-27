import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["전체 메일 발송", "점심 도시락 주문", "회의실 예약"],
} satisfies FurtherTexts<typeof import("../../../scenes/message-queue")>;
