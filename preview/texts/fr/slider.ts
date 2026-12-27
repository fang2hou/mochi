import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    withValue: "Avec libellé et valeur",
    percent: "Pourcentage",
    disabled: "Désactivé",
    volume: "Volume",
    share: "Part",
    light: "Luminosité",
    range: "Plage",
    hours: "Plage ouvrée",
    from: "Début",
    to: "Fin",
    scene: "Taille de lecture",
    textSize: "Taille du texte",
    text: "Ajustez le corps du texte pour une lecture confortable.",
  },
} satisfies FurtherTexts<typeof import("../../demos/slider")>;
