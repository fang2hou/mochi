import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Utilisation de base",
    limits: "Limites de format et de taille",
    limitsNote:
      "Les fichiers qui ne respectent pas accept ou maxBytes s’affichent avec le motif du refus et ne sont jamais transmis à onFiles.",
    single: "Fichier unique",
    disabled: "Désactivé",
    claim: "Envoi de justificatifs",
    receipts: "Justificatifs",
    photo: "Photo de badge",
    hotel: "Facture hôtel.pdf",
    train: "Billet de train.jpg",
  },
} satisfies FurtherTexts<typeof import("../../demos/file-drop")>;
