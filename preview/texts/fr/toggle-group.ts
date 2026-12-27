import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Par défaut, un seul élément peut être choisi et un second clic annule la sélection.",
    several: "Sélection multiple",
    withCount: "Avec compteurs",
    withIcon: "Avec icônes",
    joined: "Barre soudée",
    joinedNote: "La prop joined réunit les boutons dans une seule barre.",
    scene: "Mise en forme de texte",
    kind: "Catégorie",
    customer: "Clients",
    product: "Produits",
    person: "Contacts",
    term: "Termes",
    format: "Style du texte",
    bold: "Gras",
    italic: "Italique",
    underline: "Souligné",
    strike: "Barré",
    sentence: "Cette phrase reflète les styles actifs.",
    disabled: "Désactivé",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle-group")>;
