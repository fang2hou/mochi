import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    took: "Réflexion",
    thought: "Douze personnes.\nDeux tables de six,\ncôte à côte.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/reasoning")>;
