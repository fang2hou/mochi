import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    form: "Formulaire de carte",
    formNote:
      "PaymentCardForm reflète la saisie en direct. Réservé aux prototypes, utilisez en production les champs hébergés de votre prestataire de paiement.",
    hosted: "Champs hébergés",
    hostedNote:
      "Les champs hébergés ne dévoilent jamais le numéro. Passez le réseau détecté et le champ actif via network et focus.",
    networks: "Réseaux",
    networksNote:
      "Le réseau est déduit du numéro et définit le logo, la teinte de la carte, le groupement des chiffres et la longueur du code.",
    code: "Code de sécurité",
    codeNote:
      'focus="code" retourne la carte. Sur une carte Amex, le code figure au recto.',
    saved: "Carte enregistrée",
    savedNote: "Passez last4 pour n’afficher que les quatre derniers chiffres.",
    selected: "Sélectionnée",
    expired: "Expirée",
    sizes: "Tailles",
    list: "Dans une liste",
    listNote: 'size="mini" tient sur une ligne de liste.',
    custom: "Couleur et logo personnalisés",
    customNote:
      "color change le fond de la carte et marks remplace le logo fourni par votre propre visuel.",
    errors: "Erreurs",
    numberError: "Vérifiez le numéro de carte",
    expiryError: "Cette carte a expiré",
    holder: "Claire Moreau",
    work: "Carte pro",
    private: "Carte perso",
    expires: "Expire fin 08/29",
    ended: "Expirée fin 03/26",
    expiredBadge: "Expirée",
    pay: "Payer 48,00 €",
    advice: "N’afficher que le nécessaire",
    adviceDo:
      "Affichez uniquement les quatre derniers chiffres d’une carte enregistrée.",
    adviceDont: "Ne réaffichez pas le numéro complet.",
    accepted: "Réseaux acceptés",
    acceptedNote:
      "accepted affiche les logos des réseaux acceptés tant que le numéro n’est pas reconnu. Une liste vide masque cette rangée.",
  },
} satisfies FurtherTexts<typeof import("../../demos/payment-card")>;
