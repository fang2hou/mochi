import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "磨豆機",
    quiet: "更安靜",
    cheap: "更便宜",
    hand: "手搖款",
    motor: "電動款",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/ranked-choice")>;
