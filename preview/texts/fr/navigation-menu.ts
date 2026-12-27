import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Un même panneau se déplace vers la rubrique survolée et s’adapte à son contenu selon columns.",
    current: "Page actuelle",
    currentNote:
      "active indique la page en cours, y compris aux lecteurs d’écran.",
    narrow: "Dans un espace étroit",
    narrowNote:
      "Lorsque les rubriques ne tiennent plus sur la ligne, elles basculent d’elles-mêmes dans un tiroir.",
    brand: "Balise",
    product: "Produit",
    calendar: "Calendrier",
    calendarText: "Voir les disponibilités et réserver une salle",
    documents: "Documents",
    documentsText: "Écrire à plusieurs avec un historique clair",
    chat: "Messagerie",
    chatText: "Questions courtes, réponses rapides",
    invoices: "Factures",
    invoicesText: "Envoyer les factures et suivre les règlements",
    resources: "Ressources",
    guides: "Guides",
    courses: "Formations",
    news: "Nouveautés",
    help: "Centre d’aide",
    prices: "Tarifs",
    overview: "Aperçu",
    signIn: "Connexion",
  },
} satisfies FurtherTexts<typeof import("../../demos/navigation-menu")>;
