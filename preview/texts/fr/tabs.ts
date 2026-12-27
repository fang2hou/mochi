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
      "Avec fill, les onglets se partagent toute la largeur du panneau ; faites glisser la poignée sur le bord pour l’observer.",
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
    tabsRoom: "Adaptation à l’espace disponible",
    tabsRoomNote:
      "Lorsque les actions sur la sélection apparaissent, les onglets se réduisent d’eux-mêmes en icônes.",
    selectAll: "Tout sélectionner",
    archive: "Archiver",
    remove: "Supprimer",
    mails: "Messages",
    inbox: "Réception",
    unread: "Non lus",
    sent: "Envoyés",
    inboxText: "Clara a envoyé l’ordre du jour de la revue de design de mardi.",
    unreadText: "Julien a partagé les maquettes révisées de la page d’accueil.",
    sentText:
      "Vous avez transmis les notes de frais d’octobre à la comptabilité.",
  },
} satisfies FurtherTexts<typeof import("../../demos/tabs")>;
