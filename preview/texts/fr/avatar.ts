import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    image: "Photo",
    tones: "Teintes",
    sizes: "Tailles",
    sizesNote:
      "Les tailles 48, 36, 32, 28 et 24 px reprennent le rayon d’angle des boutons de même hauteur.",
    names: "Noms",
    tonesNote: "",
    failed: "Initiales de secours",
    scene: "Groupe d’avatars",
    sceneNote: "",
    review: "Bilan mensuel",
    six: "6 participants",
    guests: "Participants",
    others: "3 autres",
    sato: "Clara Moreau",
    takahashi: "Lucas Bernard",
    nakamura: "Inès Laurent",
    watanabe: "Julien Petit",
  },
} satisfies FurtherTexts<typeof import("../../demos/avatar")>;
