import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    mentions: "멘션",
    night: "야간 알림 끄기",
    weekly: "주간 요약 메일",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/settings")>;
