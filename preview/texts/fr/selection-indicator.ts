import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    own: "Boutons personnalisés",
    ownNote:
      "Placez SelectionIndicator en premier dans la piste et ajoutez data-selected sur le bouton actif.",
    across: "Entre plusieurs conteneurs",
    acrossNote:
      "Donnez la même prop group aux indicateurs de conteneurs distincts pour faire glisser le fond de l’ancien emplacement au nouveau.",
    none: "Aucune sélection",
    switch: "Changer de vue",
    meetings: "Réunions",
    knowledge: "Docs",
    settings: "Paramètres",
    clear: "Effacer la sélection",
  },
} satisfies FurtherTexts<typeof import("../../demos/selection-indicator")>;
