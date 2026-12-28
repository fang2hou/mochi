import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Simple",
    reduced: "Prix réduit",
    reducedNote:
      "Les lecteurs d’écran distinguent les deux prix, et beforeLabel permet d’adapter l’intitulé lorsque la loi l’exige.",
    from: "Prix de départ",
    per: "Prix à l’unité",
    perMonth: "par mois",
    perWeight: "les 100 g",
    coffee: "Café en grains, 250 g",
    sizes: "Tailles",
    plan: "Mensuel ou annuel",
    period: "Facturation",
    monthly: "Mensuel",
    yearly: "Annuel",
    currency: "EUR",
    low: 68,
    high: 85,
    bag: 11.5,
    weight: 4.6,
    seat: 12,
    seatYearly: 10,
  },
} satisfies FurtherTexts<typeof import("../../demos/price")>;
