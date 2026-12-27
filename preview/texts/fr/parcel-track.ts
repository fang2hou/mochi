import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    way: "En cours d’acheminement",
    wayNote:
      "current désigne l’étape en cours. Les étapes précédentes sont marquées comme terminées.",
    moving: "Avancement étape par étape",
    move: "Étape suivante",
    restart: "Recommencer",
    cancelled: "Commande annulée",
    label: "Suivi du colis",
    ordered: "Commandé",
    packed: "Préparé",
    shipped: "Expédié",
    delivered: "Livré",
    orderedAt: "19 janv.",
    packedAt: "20 janv.",
    shippedAt: "20 janv.",
    deliveredAt: "21 janv.",
    withFacts: "Avec les détails de la commande",
    number: "N° de commande",
    arrival: "Livraison prévue",
    sendTo: "Adresse",
    address: "14 rue des Martyrs, 75009 Paris",
  },
} satisfies FurtherTexts<typeof import("../../demos/parcel-track")>;
