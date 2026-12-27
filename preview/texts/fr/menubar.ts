import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Lorsqu’un menu est ouvert, le pointeur et les flèches gauche et droite ouvrent aussitôt le suivant.",
    choices: "Cases à cocher et boutons radio",
    disabled: "Désactivé",
    commands: "Commandes du document",
    file: "Fichier",
    edit: "Édition",
    view: "Affichage",
    zoom: "Zoom",
    help: "Aide",
    newDocument: "Nouveau document",
    open: "Ouvrir…",
    export: "Exporter",
    plainText: "Texte brut",
    print: "Imprimer…",
    undo: "Annuler",
    redo: "Rétablir",
    cut: "Couper",
    copy: "Copier",
    paste: "Coller",
    shortcuts: "Raccourcis clavier",
    contact: "Contacter l’assistance",
    ruler: "Règle",
    outline: "Plan",
    pageSize: "Format de page",
  },
} satisfies FurtherTexts<typeof import("../../demos/menubar")>;
