import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    checkout: "Tunnel de paiement",
    checkoutNote:
      "Le moyen choisi se déplie sur place. Les options courantes dans le pays s’affichent en premier.",
    basic: "Usage de base",
    marks: "Logos des marques",
    marksNote:
      "A row with a known kind shows its mark automatically. Standalone marks come from payment-marks.",
    code: "QR code",
    codeNote:
      "until définit l’expiration du code et onRenew est appelé quand l’utilisateur en demande un nouveau.",
    expiredCode: "QR code expiré",
    order: "Ordre selon la région",
    orderNote: "Passez byLocale={false} pour garder votre propre ordre.",
    disabled: "Désactivé",
    total: "Total",
    sum: "48,00 €",
    pay: "Payer 48,00 €",
    savedName: "Visa finissant par 4242",
    savedNote: "Expire fin 08/29",
    addCard: "Ajouter une nouvelle carte",
    scan: "Scannez avec votre téléphone",
    scanNote: "Ouvrez l’application et scannez ce code pour payer.",
    openApp: "Vous validerez le paiement sur votre appareil.",
    bankNote:
      "Les coordonnées bancaires vous seront envoyées après la commande. Effectuez le virement sous 3 jours.",
    phone: "Numéro de téléphone",
    phoneSample: "06 39 98 01 23",
    phoneNote:
      "Vous recevrez par SMS un code de paiement à présenter en caisse.",
    bankTime: "Comptez 1 à 2 jours ouvrés",
    cashTime: "À régler sous 3 jours",
    ownName: "Kinako Pay",
    ownNote: "Solde de 62,50 €",
    unavailable: "Indisponible pour cette commande",
    advice: "Garder une liste courte",
    adviceDo: "Mettez en avant les moyens habituels et repliez le reste.",
    adviceDont: "N’affichez pas tous les moyens de paiement d’un seul coup.",
    ownMark: "Logo personnalisé",
    ownMarkNote:
      "Passez n’importe quelle icône ou image via mark pour remplacer le logo habituel.",
    markForms: "Symbol or full mark",
    markTones: "Brand colors or a single color",
    listTones: "Mark colors in the list",
    listTonesNote:
      "By default, marks take on their colors on hover and when selected. markTone keeps one version.",
    title: "Moyen de paiement",
  },
} satisfies FurtherTexts<typeof import("../../demos/payment-method")>;
