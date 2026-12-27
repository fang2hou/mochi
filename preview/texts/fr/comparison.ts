import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    differences: "Uniquement ce qui change",
    differencesNote:
      "Les lignes identiques sur tous les modèles sont repliées ensemble.",
    current: "Mettre un choix en avant",
    currentNote:
      "best signale la meilleure valeur d’une ligne. Omettez-le quand c’est une question de préférence.",
    unknown: "Valeurs manquantes",
    unknownNote: "Une entrée absente de values s’affiche comme non renseignée.",
    label: "Lampes de bureau",
    arm: "Bras Long",
    clip: "Lampe Pince",
    dome: "Petit Dôme",
    brightness: "Flux lumineux",
    armBright: "900 lm",
    clipBright: "250 lm",
    domeBright: "600 lm",
    foot: "Socle",
    armFoot: "23 cm",
    clipFoot: "Aucun",
    domeFoot: "13 cm",
    price: "Prix",
    armPrice: "64 €",
    clipPrice: "29 €",
    domePrice: "42 €",
    warranty: "Garantie",
    warrantyValue: "2 ans",
    plug: "Alimentation",
    plugValue: "USB-C",
    life: "Durée de vie LED",
    lifeValue: "25 000 heures",
  },
} satisfies FurtherTexts<typeof import("../../demos/comparison")>;
