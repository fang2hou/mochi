import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    statesNote:
      "Survolez ou pressez l’anneau pour voir le détail des tokens. Il passe à l’orange à 80 % et au rouge à 95 %.",
    enough: "Utilisation normale",
    low: "Seuil proche",
    full: "Presque saturé",
    conversation: "Historique de l’échange",
    files: "Pièces jointes",
    instructions: "Instructions système",
    lowNote: "Retirez les fichiers inutilisés pour prolonger l’échange.",
    fullNote:
      "Les anciens messages seront résumés dès la prochaine réponse. Ouvrez une nouvelle conversation avec les éléments clés si la formulation exacte compte.",
  },
} satisfies FurtherTexts<typeof import("../../demos/context-meter")>;
