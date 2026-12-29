import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    busy: "Action en cours",
    action: "Avec bouton",
    notes: "Avec icône",
    notesNote:
      "Utilisez Marker pour les événements, repères horaires et coupures du fil qui ne sont pas des messages.",
    busyNote:
      "Un marqueur actif affiche un reflet animé et annonce les changements d’état aux lecteurs d’écran.",
    read: "3 fichiers lus",
    joined: "Camille a rejoint la conversation",
    working: "Vérification de l’agenda",
    condensing: "Résumé de la conversation en cours",
    stopped: "Réponse interrompue",
    again: "Réessayer",
    lines: "Séparateurs et repères",
    unread: "Non lus",
    saved: "Enregistré",
    scene: "Dans un fil de discussion",
    question: "Une salle de réunion est-elle libre vendredi à 14 h ?",
    checking: "Vérification des salles de réunion",
    checked: "Salles de réunion vérifiées",
    answer:
      "La grande salle est prise, mais celle du deuxième étage est libre de 14 h à 16 h.",
    tones: "Teintes",
    moved: "Réunion déplacée à jeudi",
    limit: "Plus que 3 réponses aujourd’hui",
    lost: "Connexion au calendrier perdue",
    summed: "Conversation résumée jusqu’ici",
    checkpoint: "Point de reprise",
    name: "Avant la répartition du tableau par service",
    returned: "Revenu à l’état avant la répartition du tableau par service",
    undo: "Annuler",
    ask1: "Mets les ventes d’octobre à décembre dans un tableau.",
    answer1:
      "Voici les ventes mensuelles réunies dans un tableau. Décembre est le meilleur mois, en hausse de 14 % par rapport à octobre.",
    ask2: "Maintenant ventile ces chiffres par service.",
    answer2:
      "Voici le détail par service. L’équipe commerciale 1 porte plus de la moitié de la progression.",
    goBack: "Revenir à un point de reprise",
    goBackNote:
      "Un clic sur le bouton restaure aussitôt l’état sans boîte de confirmation et propose d’annuler.",
  },
} satisfies FurtherTexts<typeof import("../../demos/marker")>;
