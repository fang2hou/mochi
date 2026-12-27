import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    currency: "TWD",
    balance: 380,
    fare: 20,
    from: "忠孝復興",
    to: "忠孝敦化",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/transit-card")>;
