import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    text: ["Demander les clés à ", "Emma", "."],
    short: "EM",
    name: "Emma Martin",
    place: ["Accueil", "3e étage"],
    phone: ["Poste", "8021"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/preview-card")>;
