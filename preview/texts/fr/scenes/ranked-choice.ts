import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Moulins à café",
    quiet: "Silencieux",
    cheap: "Moins cher",
    hand: "Manuel",
    motor: "Électrique",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/ranked-choice")>;
