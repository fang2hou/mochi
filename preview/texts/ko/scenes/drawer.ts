import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "부산 출장",
    items: [
      ["KTX", "₩119,600"],
      ["숙박", "₩110,000"],
    ],
    total: ["합계", "₩229,600"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/drawer")>;
