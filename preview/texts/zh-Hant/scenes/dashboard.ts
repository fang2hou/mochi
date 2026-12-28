import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    sales: "本週銷售額",
    currency: "TWD",
    rate: 30,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/dashboard")>;
