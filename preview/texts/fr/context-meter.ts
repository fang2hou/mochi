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
      "Dans cet exemple, l’application résume les anciens messages à partir de la prochaine réponse. Pour garder le texte original, copiez les passages nécessaires dans une nouvelle conversation.",
  },
} satisfies FurtherTexts<typeof import("../../demos/context-meter")>;
