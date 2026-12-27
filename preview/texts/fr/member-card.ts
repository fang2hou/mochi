import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    till: "En caisse",
    tillNote:
      "Passez une prop value à chaque carte. Escape ou un second appui la range, et l’écran reste allumé tant qu’un code est affiché.",
    programs: "Programmes de points japonais",
    programsNote:
      "Les logos viennent de point-marks. Les cartes restent sobres car le visuel des vraies cartes est protégé.",
    one: "Carte seule",
    oneNote:
      "defaultOpen affiche le code dès l’ouverture. Un appui sur le numéro le copie.",
    levels: "Statut et progression",
    stamps: "Carte à tampons",
    formats: "Code-barres ou QR code",
    formatsNote:
      "Le code-barres utilise le format Code 128 et n’accepte que les lettres latines et les chiffres.",
    codeNote: "Code distinct du numéro",
    codeNoteNote:
      "code définit la valeur scannée, number le numéro affiché et copié.",
    advice: "Garder la carte visible",
    adviceDo:
      "En caisse, on reconnaît tout de suite la carte et on scanne le code juste à côté.",
    adviceDont: "Un numéro seul oblige à le saisir à la main.",
    link: "Associer une carte",
    first: "Points Mirabelle",
    second: "Club Verveine",
    shop: "Halles Montclair",
    cafe: "Fournil de l’Orme",
    level: "Argent",
    nextLevel: "Or",
    untilNext: "260 points",
    expiry: "120 points expirent le 31/01",
    reward: "10 tampons pour un café offert",
    rewardReady: "Le prochain café est offert",
    addStamp: "Ajouter un tampon",
    newCard: "Nouvelle carte",
    codeChanges: "Change toutes les 5 minutes",
    currency: "EUR",
    points: 640,
    worth: 6.4,
    secondPoints: 215,
    secondWorth: 2.15,
    shopPoints: 740,
  },
} satisfies FurtherTexts<typeof import("../../demos/member-card")>;
