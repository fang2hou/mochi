import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    radio: "Choix exclusif",
    sort: "Trier par",
    byName: "Nom",
    byDate: "Date",
    area: "Base",
    areaNote:
      "Faites un clic droit, ou un appui long sur écran tactile, pour ouvrir le menu.",
    here: "Clic droit ici",
    copy: "Copier",
    copyLink: "Copier le lien",
    edit: "Modifier",
    scene: "Liste de fichiers",
    sceneNote: "",
    file1: "Compte rendu de lancement",
    file2: "Feuille de route T2",
    file3: "Synthèse des entretiens clients",
    actionsOf: (title) => `Actions pour ${title}`,
    rename: "Renommer",
    duplicate: "Dupliquer",
    move: "Déplacer",
    meetings: "Réunions",
    planning: "Cadrage",
    research: "Études",
    pin: "Épingler en haut",
    remove: "Supprimer",
  },
} satisfies FurtherTexts<typeof import("../../demos/context-menu")>;
