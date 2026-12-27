import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Train",
    earlier: "30 min plus tôt",
    later: "30 min plus tard",
    dearer: "+12 €",
    cheaper: "−12 €",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/alternatives")>;
