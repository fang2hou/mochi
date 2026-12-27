import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    compared: "Avec et sans",
    corners: "Conserver le rayon d’angle",
    cornersNote:
      "Appliquez le hook sur une surface Motion sans texte pour garder des coins ronds pendant l’étirement, puis placez le texte au-dessus.",
    with: "Avec",
    without: "Sans",
    toggle: "Basculer",
    glide: "Bord avant et bord arrière",
    glideNote:
      "Un bord part avant l’autre et étire la surface pendant le déplacement sans déformer ses angles.",
    move: "Déplacer",
    candidate: "À vérifier",
    candidateText:
      "La date de validité du devis ne correspond pas à la demande du client. Vérifiez avec le responsable du compte avant l’envoi.",
  },
} satisfies FurtherTexts<typeof import("../../demos/use-scale-correction")>;
