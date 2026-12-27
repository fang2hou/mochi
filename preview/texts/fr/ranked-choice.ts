import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    counting: "Pondérer les critères",
    countingNote:
      "scores va de 0 à 1 par critère. Activer un critère augmente son poids et reclasse les options.",
    pictures: "Avec images et arguments",
    picturesNote:
      "reason et drawback prennent chacun une phrase. because indique pourquoi cette option arrive en tête.",
    pending: "Pendant la recherche",
    pendingNote: "pending indique le nombre d’options encore attendues.",
    lamps: "Lampes de bureau",
    bright: "Plus lumineux",
    small: "Plus compact",
    cheap: "Moins cher",
    arm: "Bras Long",
    clip: "Lampe Pince",
    dome: "Petit Dôme",
    armPrice: "64 €",
    clipPrice: "29 €",
    domePrice: "42 €",
    armReason: "Éclaire tout le bureau, même avec deux écrans.",
    armDrawback: "Le socle prend beaucoup de place.",
    clipReason: "Se fixe à une étagère sans encombrer le plateau.",
    clipDrawback: "Trop faible pour lire longtemps.",
    domeReason: "Lumière douce et petit socle.",
    domeDrawback: "Le bras ne s’oriente pas.",
    because: "Petit Dôme est le plus adapté à un petit bureau.",
    advice: "Mentionner aussi les limites",
    adviceDo:
      "Indiquez un point faible pour chaque option, y compris celle mise en avant.",
    adviceDont:
      "Évitez de vanter toutes les options. Impossible de trancher entre trois gagnants.",
    praise: "La lampe idéale pour tous les bureaux.",
  },
} satisfies FurtherTexts<typeof import("../../demos/ranked-choice")>;
