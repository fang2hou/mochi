import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Saisie d’un code",
    basicNote:
      "Essayez mhck 7k2p 9xw4. Espaces, tirets, minuscules et caractères pleine chasse sont acceptés.",
    results: "Réponses possibles",
    ownMessage: "Message personnalisé",
    ownMessageNote:
      "message remplace le texte par défaut, par exemple pour indiquer le montant manquant à la commande.",
    advice: "Expliquer comment corriger",
    adviceDo:
      "Indiquer pourquoi le code est refusé et le laisser dans le champ.",
    adviceDont:
      "« Invalide » n’aide pas, et vider le champ oblige à tout retaper.",
    gain: "Remise 5 €",
    tooSmall: "Valable dès 50 €. Ajoutez encore 2 € pour l’utiliser.",
    vague: "Code invalide.",
    code: "HIVER5",
  },
} satisfies FurtherTexts<typeof import("../../demos/redeem-code")>;
