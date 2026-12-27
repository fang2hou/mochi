import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    checkout: "Étape de paiement",
    checkoutNote:
      "Les déductions s’appliquent de haut en bas. takeOff calcule la part déduite par chacune et ce qu’il reste à payer.",
    part: "Utiliser une partie des points",
    partNote: "step fixe le palier minimal de points utilisables en une fois.",
    inFull: "Couvert par une carte cadeau",
    advice: "Afficher chaque déduction",
    adviceDo:
      "Chaque ligne indique le montant déduit et ce qu’il reste à payer.",
    adviceDont: "Le total change sans qu’on voie pourquoi.",
    payment: "Paiement",
    codeName: "Code promo",
    pointsName: "Points Valprix",
    pointsNote: "Solde de 640",
    giftName: "Carte cadeau",
    giftNote: "Solde de 25,00 €",
    pay: "Payer {amount}",
    code: "HIVER5",
    country: "FR",
    method: "card",
    currency: "EUR",
    total: 48,
    coupon: 5,
    points: 640,
    pointWorth: 0.01,
    pointStep: 20,
    somePoints: 400,
    gift: 25,
  },
} satisfies FurtherTexts<typeof import("../../demos/order-savings")>;
