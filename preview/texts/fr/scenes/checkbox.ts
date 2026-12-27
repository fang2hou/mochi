import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    room: "Réserver la salle",
    slides: "Imprimer les supports",
    invite: "Envoyer les invitations",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/checkbox")>;
