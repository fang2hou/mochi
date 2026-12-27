import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    long: "Chemin long",
    longNote:
      "Les niveaux intermédiaires qui dépassent sont regroupés dans un menu déroulant.",
    narrow: "Titre de page long",
    narrowNote:
      "Le dernier niveau est tronqué en dernier et affiche son nom complet au survol.",
    withIcon: "Avec icônes",
    asLink: "Avec un routeur",
    asLinkNote: "Passez le composant de lien de votre routeur à render.",
    home: "Accueil",
    documents: "Documents",
    sales: "Ventes",
    year: "2026",
    customers: "Clients",
    fair: "Salon d’automne",
    quote: "Devis du stand",
    longQuote:
      "Devis du stand, deuxième version avec éclairage et plancher surélevé",
    settings: "Paramètres",
    members: "Membres",
  },
} satisfies FurtherTexts<typeof import("../../demos/breadcrumb")>;
