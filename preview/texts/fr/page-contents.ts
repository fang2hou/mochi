import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "À côté d’un article",
    line: "Sur une ligne",
    lineNote:
      "Sous breakpoint, le composant tient sur une ligne avec le titre en cours et déplie la liste au clic.",
    progress: "Progression de lecture",
    read: "Progression de lecture",
    before: "Avant le départ",
    beforeText:
      "Demandez la validation de votre responsable au moins une semaine à l’avance. Indiquez la destination, les dates et le budget prévu.",
    booking: "Réservations",
    bookingText:
      "Réservez via le portail voyage afin que l’entreprise soit facturée directement. Si vous passez par un autre site, conservez la confirmation.",
    trains: "Train",
    trainsText:
      "Réservez une place en seconde classe. La première classe est autorisée pour les trajets de plus de quatre heures.",
    hotels: "Hôtel",
    hotelsText:
      "Le plafond est fixé à 180 € TTC par nuit. Demandez au préalable si aucun hôtel n’est disponible à ce tarif.",
    receipts: "Justificatifs",
    receiptsText:
      "Photographiez chaque justificatif le jour même. Les reçus papier ne sont plus collectés.",
    allowance: "Indemnité journalière",
    allowanceText: "Elle est versée avec votre prochain salaire.",
    questions: "Questions",
    questionsText: "Écrivez au service voyages.",
  },
} satisfies FurtherTexts<typeof import("../../demos/page-contents")>;
