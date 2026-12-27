import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Chaque message en attente peut être modifié, retiré ou envoyé tout de suite.",
    scene: "Avec la zone de message",
    sceneNote:
      "Passez onQueue à Composer pour que les messages envoyés pendant une réponse patientent au-dessus du champ.",
    first: "Affiche tous les montants en milliers d’euros.",
    second:
      "Prépare ensuite un court résumé que je pourrai transférer à Thomas.",
    draft: "Ajoute les chiffres de l’an dernier en face.",
    sent: "Envoyé : ",
  },
} satisfies FurtherTexts<typeof import("../../demos/message-queue")>;
