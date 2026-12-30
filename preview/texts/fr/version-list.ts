import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Consulter et restaurer une version",
    basicNote:
      "Une version restaurée s’ajoute en haut de la liste, si bien que rien ne se perd.",
    popover: "Dans un popover",
    versions: "Versions",
    shorter: "Version raccourcie",
    edited: "Formule d’appel revue",
    first: "Premier jet",
    shorterExtent: "3 passages",
    editedExtent: "1 passage",
    restored: (name: string) => `Restaurée : ${name}`,
  },
} satisfies FurtherTexts<typeof import("../../demos/version-list")>;
