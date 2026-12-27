import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    sizes: "Tailles",
    withYear: "Avec l’année",
    langs: "Langues et tailles",
    langsNote: "",
    weekday: "Jours alignés",
    weekdayNote:
      "Chaque badge de jour a la même largeur pour aligner une colonne de dates.",
    scene: "Liste de réunions",
    sceneNote: "",
    first: "Lancement du chantier V2",
    second: "Point mensuel",
    third: "Point recrutement T2",
    fourth: "Bilan de fin d’année",
  },
} satisfies FurtherTexts<typeof import("../../demos/date-label")>;
