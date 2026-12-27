import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Deux boutiques",
    near: "Grain & Filtre",
    far: "Halle Centrale",
    shipping: "Livraison",
    prices: { near: 48, far: 44 },
    shippings: { near: 0, far: 9 },
    write: (amount) => (amount < 0 ? `−${-amount} €` : `${amount} €`),
  },
} satisfies FurtherTexts<typeof import("../../../scenes/price-offers")>;
