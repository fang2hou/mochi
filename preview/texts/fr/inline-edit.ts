import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    emptyTitle: "Vide",
    hint: "Saisir le titre de la réunion",
    click: "Cliquer pour modifier",
    clickNote:
      "Un clic active l’édition sur place sans décalage de mise en page. Validez avec Entrée ou un clic extérieur, annulez avec Échap.",
    title: "Titre",
    wraps: "Texte sur plusieurs lignes",
    name: "Titre de la réunion",
    kickoff: "Lancement de la V2",
    point: "À valider",
    question:
      "Confirmer la date cible de mise en ligne, le passage de relais à l’équipe technique et le raccordement aux outils existants.",
    selection: "Sélection",
    selectionNote:
      "La sélection du texte adopte des coins arrondis au lieu du rectangle brut du navigateur.",
    agenda: "Sujet",
    plans: "Revoir l’organisation de l’équipe au T3 et les postes ouverts",
  },
} satisfies FurtherTexts<typeof import("../../demos/inline-edit")>;
