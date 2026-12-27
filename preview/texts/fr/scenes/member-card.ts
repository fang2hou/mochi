import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "Points Mirabelle",
    second: "Club Verveine",
    shop: "Halles Montclair",
    level: "Argent",
    link: "Associer une carte",
    points: 640,
    worth: 6.4,
    currency: "EUR",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/member-card")>;
