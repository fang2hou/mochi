import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "Merci d’être\npassés nous voir.",
    more: "La suite",
    rest: "Il ne reste plus\nde chouquettes.",
    last: "À très bientôt.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/collapsible")>;
