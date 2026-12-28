import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    even: "Graisse uniforme",
    evenNote:
      "Passez uniform pour donner la même graisse à tous les éléments, utile pour une signature discrète sous un titre.",
    counts: "Avec compteurs",
    kindsNote:
      "Utilisez InlineMeta pour quelques repères courts, InlineCounts pour des chiffres nommés et DescriptionList pour des paires clé-valeur.",
    person: "Clara Moreau",
    team: "Produit",
    place: "Nantes",
    meetings: "Réunions",
    hours: "Heures",
    tasks: "Actions à suivre",
    compare: "Bonnes pratiques",
    spaced: "Séparez les éléments par l’espacement et la graisse.",
    barred: "N’ajoutez ni barres ni points qui rivalisent avec les valeurs.",
    scene: "Documents récents",
    rows: [
      ["Plan d’activité T2", "Clara Moreau", "17 déc.", "3 pages"],
      [
        "Résultats de l’enquête clients",
        "Lucas Bernard",
        "16 déc.",
        "12 pages",
      ],
      ["Livret d’accueil", "Inès Laurent", "11 déc.", "28 pages"],
    ],
    documents: "Documents",
    comments: "Commentaires",
    open: "Ouverts",
    stacked: "Paramètres d’API",
    stackedNote:
      'Utilisez layout="stacked" pour les valeurs longues et placez les champs imbriqués dans un Collapsible.',
    required: "Requis",
    customer: "Client destinataire de la facture",
    due: "Date limite de paiement ; 30 jours après la date de facture par défaut",
    address: "Adresse de facturation ; utilise celle du client par défaut",
    fields: "Champs de l’adresse",
    city: "Ville ou commune",
    postal: "Code postal sans espace ni tiret",
  },
} satisfies FurtherTexts<typeof import("../../demos/metadata")>;
