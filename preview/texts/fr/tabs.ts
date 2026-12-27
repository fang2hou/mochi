import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    sizes: "Tailles",
    basic: "Exemple de base",
    basicNote:
      "Une tabulation place le focus sur la barre d’onglets, puis les flèches passent de l’un à l’autre.",
    switch: "Changer de vue",
    withDisabled: "Onglet désactivé",
    shortNames: "Libellés courts",
    shortIcons: "Repli en icônes",
    shortening: "Repli automatique",
    listShort: "Liste",
    talkShort: "Texte",
    scene: "Panneau latéral",
    sceneNote:
      "Les onglets occupent toute la largeur du panneau ; tirez le coin inférieur droit pour redimensionner.",
    info: "Détails de la réunion",
    list: "À vérifier",
    listText:
      "Trois points à confirmer : la date de mise en ligne, les responsables par chantier et le raccordement aux outils existants.",
    digest: "Synthèse",
    digestText:
      "Deux devis seront envoyés avant la mise en ligne du mois prochain.",
    talk: "Transcription",
    talkText:
      "La réunion s’est ouverte sur : « Écoutons d’abord les retours du terrain. »",
    memo: "Notes",
    memoText: "Associer l’équipe technique au prochain point.",
    three: "Trois points à valider avant la mise en ligne.",
    later: "La synthèse s’affiche une fois la réunion terminée.",
  },
} satisfies FurtherTexts<typeof import("../../demos/tabs")>;
