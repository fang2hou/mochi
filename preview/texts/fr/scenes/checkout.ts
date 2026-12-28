import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    steps: "Étapes de commande",
    basket: "Panier",
    delivery: "Livraison",
    payment: "Paiement",
    beanie: "Bonnet côtelé",
    oneSize: "Taille unique",
    currency: "EUR",
    sum: 112,
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkout")>;
