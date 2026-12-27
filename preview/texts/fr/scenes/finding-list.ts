import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Pendant l’appel",
    wish: "Souhait",
    limit: "Contrainte",
    question: "En suspens",
    window: "Bureau côté fenêtre",
    budget: "1 900 € max.",
    dog: "Chien accepté ?",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/finding-list")>;
