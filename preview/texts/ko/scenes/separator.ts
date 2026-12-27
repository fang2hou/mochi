import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    food: [
      ["오늘의 수프", "₩6,500"],
      ["시저 샐러드", "₩9,500"],
    ],
    drink: ["커피 또는 차", "무료"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/separator")>;
