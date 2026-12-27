import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    document: "Points tirés d’un document",
    documentNote: "Cliquez sur un point pour ouvrir le passage correspondant.",
    kinds: "Souhaits, contraintes et questions",
    kindsNote:
      "plays renvoie à un moment d’un enregistrement et open signale une question restée sans réponse.",
    plain: "Sans renvoi vers la source",
    lease: "Bail rue des Acacias.pdf",
    leaseTitle: "Bail commercial",
    rent: "Loyer de 1 800 € par mois",
    rentPlace: "Page 1",
    rentWords: "Loyer mensuel hors charges : 1 800 €",
    notice: "Préavis de trois mois",
    noticePlace: "Page 3",
    noticeWords: "Délai de préavis : 3 mois",
    found: "Relevé dans le bail",
    call: "Relevé pendant l’appel",
    wish: "Souhait",
    limit: "Contrainte",
    question: "En suspens",
    light: "Une pièce lumineuse pour deux bureaux",
    budget: "1 900 € par mois maximum",
    parking: "Y a-t-il une place de parking ?",
  },
} satisfies FurtherTexts<typeof import("../../demos/finding-list")>;
