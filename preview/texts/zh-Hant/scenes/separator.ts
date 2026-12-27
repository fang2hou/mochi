import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    food: [
      ["番茄濃湯", "NT$90"],
      ["凱撒沙拉", "NT$150"],
    ],
    drink: ["附餐咖啡或茶", "免費"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/separator")>;
