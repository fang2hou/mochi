import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    prompt: "Prompt distinct du libellé",
    short: "Délai notes de frais",
    promptNote:
      "Affichez un libellé court sur la puce tout en envoyant un prompt complet au clic.",
    grid: "Amorces de conversation",
    gridNote:
      "Disposez les suggestions de départ en grille de largeur égale à l’ouverture d’une discussion.",
    minutes: "Résumer les décisions des réunions de la semaine",
    trip: "Estimer le budget du déplacement de la semaine prochaine",
    mails: "Quels clients attendent encore une réponse ?",
    expenses: "Quelle est la date limite pour les notes de frais ?",
    sent: "Envoyé",
    back: "Revenir aux suggestions",
    follow: "Questions de relance",
    followNote:
      "Un clic masque la liste et envoie la suggestion comme prochain message.",
    answer:
      "Les notes de frais sont à déposer le 24 de chaque mois au plus tard. Comme cela tombe un jeudi ce mois-ci, envoyez-les avant 17 h.",
    late: "Et si je dépasse la date ?",
    who: "Qui les valide ?",
    remind: "Me le rappeler la veille",
    disabled: "Agent en cours de réponse",
  },
} satisfies FurtherTexts<typeof import("../../demos/suggestion")>;
