import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    words: ["회의는", "월요일에", "금요일에", ""],
    cancel: "취소",
    send: "전송",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/message-editor")>;
