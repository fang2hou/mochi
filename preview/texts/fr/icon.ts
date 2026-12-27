import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote: "Utilisez par défaut les icônes au trait de lucide-react.",
    filled: "Icônes pleines",
    filledNote:
      "Les icônes pleines de lucide-extended-react servent aux états actifs.",
    duotone: "Bicolores",
    duotoneNote:
      "À partir de 20 px, les icônes bicolores de lucide-extended-react habillent discrètement un état vide, surtout en mode clair.",
    off: "Inactif",
    on: "Actif",
    sizes: "Tailles",
    sizesNote:
      "L’épaisseur du trait s’adapte à chaque taille pour garder un poids visuel constant.",
    optical: "Ajustement optique",
    opticalNote:
      "Passez opticalScale (par exemple 1.15) pour agrandir une icône visuellement petite face à ses voisines.",
    before: "Avant",
    after: "Après",
    own: "Pictogrammes dédiés",
    ownNote:
      "PauseGlyph et StopGlyph fournissent des icônes pause et arrêt pleines.",
    scene: "Commandes d’enregistrement",
    sceneNote:
      "Placez l’icône directement dans le bouton plutôt que sur un fond teinté.",
    stop: "Arrêter l’enregistrement",
    pause: "Pause",
    mic: "Tester le micro",
    search: "Rechercher",
  },
} satisfies FurtherTexts<typeof import("../../demos/icon")>;
