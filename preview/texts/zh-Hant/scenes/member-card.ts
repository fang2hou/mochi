import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "青杉點數",
    second: "澄港集點",
    shop: "木巷生鮮超市",
    level: "銀卡",
    link: "綁定會員卡",
    points: 320,
    worth: 320,
    currency: "TWD",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/member-card")>;
