import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    period: "Plage de dates",
    periodNote:
      'Avec mode="range", un seul champ réunit la date de début et la date de fin.',
    reporting: "Période du rapport",
    openEnd: "Date de fin ouverte",
    basic: "Exemple de base",
    empty: "Vide",
    kept: "Sans bouton effacer",
    bounds: "Dates min et max",
    keptNote: "Passez clearable={false} pour masquer le bouton « Effacer ».",
    boundsNote:
      "Les dates hors de la période du 7 au 25 décembre sont désactivées.",
    langs: "Langues",
    langsNote:
      "Le format de date, les jours et les boutons s’adaptent à la langue de la page.",
    disabled: "Désactivé",
    due: "Échéance",
    sceneNote:
      "Associez deux sélecteurs pour empêcher une date de fin antérieure à la date de début.",
    start: "Date de début",
    end: "Date de fin",
    open: "Non définie",
  },
} satisfies FurtherTexts<typeof import("../../demos/date-picker")>;
