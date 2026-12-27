import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    received: "Carte cadeau reçue",
    receivedNote:
      "Un appui sur la carte affiche son code. Elle s’intègre aussi dans CardWallet aux côtés des cartes de fidélité.",
    partly: "Utilisation partielle",
    give: "Offrir une carte cadeau",
    looks: "Motifs",
    looksNote: "color modifie la teinte de la carte et de son motif.",
    withPin: "Avec code PIN",
    withPinNote: "codeNote ajoute une ligne sous le numéro.",
    advice: "Afficher le solde restant",
    adviceDo:
      "Le solde et la date de validité figurent sur la carte avant même le passage en caisse.",
    adviceDont: "Le montant initial seul ne dit pas combien il reste.",
    shop: "Librairie L’Écume",
    giver: "Clara",
    message: "Bon anniversaire et bonne lecture",
    until: "Valable jusqu’au 31/12/2027",
    pay: "Payer 18,50 €",
    startOver: "Recommencer",
    giveTitle: "Envoyer une carte cadeau",
    amountLabel: "Montant",
    messageLabel: "Message",
    toCheckout: "Passer au paiement",
    pin: "PIN 4826",
    currency: "EUR",
    amount: 50,
    purchase: 18.5,
    sums: [15, 30, 50, 100],
  },
} satisfies FurtherTexts<typeof import("../../demos/gift-card")>;
