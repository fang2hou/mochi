import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "커피 그라인더",
    quiet: "저소음",
    cheap: "저렴한 순",
    hand: "핸드밀",
    motor: "전동식",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/ranked-choice")>;
