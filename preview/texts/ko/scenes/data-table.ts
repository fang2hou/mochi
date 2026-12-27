import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    customer: "고객사",
    amount: "금액",
    rows: [
      ["느티나무서점", "₩1,780,000"],
      ["단풍의원", "₩4,150,000"],
      ["나루인쇄", "₩840,000"],
      ["호수호텔", "₩1,250,000"],
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/data-table")>;
