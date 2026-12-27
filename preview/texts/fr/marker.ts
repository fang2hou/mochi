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
  },
} satisfies FurtherTexts<typeof import("../../demos/marker")>;
