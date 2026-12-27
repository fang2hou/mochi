import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    own: "Panneau personnalisé",
    ownNote:
      "Entourez un élément hors Base UI avec Presence pour animer son montage et son démontage.",
    panel: "Panneau personnalisé",
    stays:
      "Ce panneau reste dans le DOM jusqu’à la fin de son animation de sortie.",
    below: "Ouvrir en bas",
    above: "Ouvrir en haut",
    right: "Ouvrir à droite",
  },
} satisfies FurtherTexts<typeof import("../../demos/presence")>;
