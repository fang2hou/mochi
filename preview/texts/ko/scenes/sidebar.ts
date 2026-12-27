import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    inbox: "수신함",
    today: "오늘",
    minutes: "회의록",
    members: "멤버",
    starred: "중요",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/sidebar")>;
