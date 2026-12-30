import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Surligner une valeur",
    basicNote:
      "Passez l’identifiant d’un DocumentRegion dans place pour le surligner au marqueur.",
    close: "Cadrer de près",
    closeNote:
      'Avec zoom="close", la page se déplace vers chaque zone ciblée et l’agrandit.',
    slip: "Ticket de caisse",
    picture: "Zones sur une image",
    pictureNote:
      "Passez box avec left, top, width et height en pourcentage de l’image.",
    invoice: "Facture",
    issuer: "Papeteries de l’Aulne SAS",
    number: "Numéro",
    numberValue: "2026-118",
    due: "Échéance",
    dueValue: "15 janvier 2027",
    amount: "Montant",
    amountValue: "1 280,00 €",
    thanks: "Merci pour votre commande.",
    receipt: "Ticket",
    shop: "Bistrot du Quai",
    lunch: "Formule midi",
    lunchPrice: "19,00 €",
    coffee: "Café",
    coffeePrice: "2,40 €",
    total: "Total",
    totalValue: "21,40 €",
    plan: "Plan d’étage",
    quiet: "Salle calme",
    kitchen: "Cuisine",
  },
} satisfies FurtherTexts<typeof import("../../demos/document-view")>;
