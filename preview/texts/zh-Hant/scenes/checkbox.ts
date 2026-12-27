import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { room: "預約會議室", slides: "列印簡報", invite: "寄出邀請" },
} satisfies FurtherTexts<typeof import("../../../scenes/checkbox")>;
