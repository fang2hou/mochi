import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    pressed: "Boutons bascule",
    disabled: "Désactivé",
    editor: "Barre d’éditeur",
    editorNote:
      "Entrez dans la barre avec Tab, puis déplacez-vous d’un contrôle à l’autre avec les flèches.",
    withInput: "Champ et lien",
    vertical: "Barre verticale",
    format: "Mise en forme",
    undo: "Annuler",
    redo: "Rétablir",
    heading: "Titre 2",
    bold: "Gras",
    italic: "Italique",
    strike: "Barré",
    link: "Lien",
    bullets: "Liste à puces",
    documents: "Documents",
    search: "Chercher un document",
    guide: "Guide",
    layout: "Alignement",
    left: "Aligner à gauche",
    center: "Centrer",
    right: "Aligner à droite",
  },
} satisfies FurtherTexts<typeof import("../../demos/toolbar")>;
