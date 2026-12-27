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
  },
} satisfies FurtherTexts<typeof import("../../demos/parcel-track")>;
