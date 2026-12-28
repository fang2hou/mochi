import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    who: "이지은",
    what: "탕비실에 케이크 있어요",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/notifications")>;
