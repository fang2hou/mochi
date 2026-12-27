import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Détail du total",
    changed: "Total mis à jour",
    changedNote:
      "before conserve l’ancien total à côté du nouveau, par exemple après un changement de livraison.",
    several: "Plusieurs articles",
    severalNote:
      "note sous le total sert à préciser un avantage crédité plus tard ou des frais réglés à part.",
    lamp: "Petit Dôme",
    lampNote: "Sauge, quantité 1",
    lampPrice: "42 €",
    bulb: "Ampoule de rechange",
    bulbNote: "Blanc chaud, quantité 2",
    bulbPrice: "12 €",
    shipping: "Livraison",
    shippingPrice: "4 €",
    fast: "Livraison express",
    fastPrice: "9 €",
    tax: "Emballage cadeau",
    taxPrice: "3 €",
    taxPriceSeveral: "4 €",
    sum: "49 €",
    fastSum: "54 €",
    severalSum: "62 €",
    points: "2 € en points fidélité crédités après la livraison.",
  },
} satisfies FurtherTexts<typeof import("../../demos/order-summary")>;
