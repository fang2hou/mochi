import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    question: "Page utile ?",
    thanks: "Merci",
    next: "Suivant",
    nextPage: "Remboursements",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/guide")>;
