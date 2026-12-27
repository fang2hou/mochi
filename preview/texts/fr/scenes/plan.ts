import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    title: "Déménagement",
    steps: [
      "Choisir le transporteur",
      "Faire les cartons",
      "Prévenir les clients",
    ],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/plan")>;
