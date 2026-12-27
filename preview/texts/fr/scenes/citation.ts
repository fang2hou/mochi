import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    said: "Fête le 18 juin",
    title: "Soirée d’été",
    place: "Note interne",
    quote: "« Vendredi 18 à 19 h sur la terrasse. »",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/citation")>;
