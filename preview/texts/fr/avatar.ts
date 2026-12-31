import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    faces: "Avatars par défaut",
    facesNote:
      "Affichés en l’absence de photo. L’identifiant ou le nom détermine l’avatar, toujours le même pour une personne.",
    choose: "Choisir ou remplacer",
    byId: "Selon l’identifiant",
    chosen: "Choisi",
    own: "Personnalisé",
    failed: "Échec du chargement",
    tonesNote: "Si la photo ne se charge pas, l’avatar par défaut s’affiche.",
    names: "Noms",
    namesNote:
      'Utilisez variant="name" lorsque le nom doit être lisible et n’apparaît pas à proximité.',
    image: "Photo",
    tones: "Teintes",
    sizes: "Tailles",
    sizesNote:
      "Les tailles 48, 36, 32, 28 et 24 px reprennent le rayon d’angle des boutons de même hauteur.",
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
