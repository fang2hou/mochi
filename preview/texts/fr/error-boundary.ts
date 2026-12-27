import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    card: "Dans une carte",
    dialog: "Dans une boîte de dialogue",
    words: "Message personnalisé",
    dialogNote:
      "Si le contenu plante dans une boîte de dialogue, elle se ferme avec un toast et réessaie à l’ouverture suivante.",
    message: "Données d’utilisation indisponibles",
    again: "Recharger",
    kept: "Affichage de secours",
    keptNote:
      "Une erreur dans ce périmètre laisse le reste de la page fonctionnel. Un clic sur Réessayer ne relance que cette section.",
    usage: "Utilisation",
    usageText: "128 documents ce mois-ci.",
    raise: "Simuler une erreur",
    custom: "Cadre personnalisé",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-boundary")>;
