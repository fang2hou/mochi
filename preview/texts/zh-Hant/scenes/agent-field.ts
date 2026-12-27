import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    phone: "電話",
    value: "2355-0178",
    other: "2355-0173",
    asks: "最後一碼是 8 還是 3？",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/agent-field")>;
