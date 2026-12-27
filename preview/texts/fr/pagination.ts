import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    few: "Peu de pages",
    sizes: "Tailles",
    short: "Format court",
    shortNote:
      'form="short" affiche uniquement la page active et le nombre total de pages.',
    narrow: "Espace restreint",
    narrowNote:
      'Avec la valeur par défaut form="auto", les numéros laissent place au format court dès que l’espace manque.',
    links: "Pages sous forme de liens",
    linksNote:
      "link affiche chaque numéro comme un lien afin que chaque page ait sa propre adresse et puisse s’ouvrir dans un nouvel onglet.",
    siblings: "Plus de numéros autour de la page active",
  },
} satisfies FurtherTexts<typeof import("../../demos/pagination")>;
