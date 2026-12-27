import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    total: "Tri par coût total",
    totalNote:
      "Passez le prix affiché et le détail des frais. L’offre au total le plus bas passe en tête, même si son prix de départ est plus élevé.",
    notes: "Avec délais de livraison",
    gone: "Rupture de stock",
    goneNote:
      "gone indique pourquoi une offre n’est pas disponible et la place en fin de liste.",
    label: "Lampe de bureau chez trois marchands",
    lampStore: "Atelier Lumière",
    market: "Halle Centrale",
    home: "Maison Sereine",
    shipping: "Livraison",
    tax: "Frais d’emballage",
    tomorrow: "Livré demain",
    friday: "Livré vendredi",
    soldOut: "Épuisé",
    prices: { lampStore: 42, market: 39, home: 45 },
    shippings: { lampStore: 3, market: 8, home: 4 },
    taxes: { lampStore: 1, market: 2, home: 1 },
    write: (amount) => (amount < 0 ? `−${-amount} €` : `${amount} €`),
  },
} satisfies FurtherTexts<typeof import("../../demos/price-offers")>;
