import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Réunion",
    plan: "Plan",
    people: "Équipe",
    items: [
      ["10:00", "Accueil"],
      ["10:15", "Essais"],
      ["11:00", "Questions"],
    ],
    names: ["CM", "TL", "JG"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/tabs")>;
