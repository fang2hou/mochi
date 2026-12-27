import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    link: "Associer une carte",
    linkNote:
      "Saisissez 13 chiffres au choix ou appuyez sur le bouton de scan. onCheck s’exécute dès que le numéro est complet.",
    problems: "Cas d’erreur",
    problemsNote:
      "Le numéro reste toujours dans le champ pour éviter d’avoir à le retaper.",
    checkDigit: "Fautes de frappe",
    checkDigitNote:
      "Renseignez check dans rule uniquement si le programme publie le calcul de sa clé. Ici, le dernier chiffre attendu est 8.",
    unlinking: "Dissocier et annuler",
    advice: "Indiquer la cause de l’erreur",
    adviceDo: "Préciser la raison du refus et conserver le numéro saisi.",
    adviceDont:
      "Un message flou et un champ vidé obligent à deviner et à tout retaper.",
    vague: "Une erreur est survenue.",
    heading: "Associer une carte de fidélité",
    programme: "Points Valprix",
    second: "Espace Para",
    shop: "Valprix",
    linkIt: "Associer cette carte",
    linkedCards: "Cartes associées",
    linkedSince: "Associée le 12 mai 2026",
    linkedLater: "Associée le 3 sept. 2026",
    unlinked: "Dissociée",
    unlink: "Dissocier",
    undo: "Annuler",
    digits: 13,
    number: "2913048572164",
    currency: "EUR",
    points: 640,
    worth: 6.4,
  },
} satisfies FurtherTexts<typeof import("../../demos/member-link")>;
