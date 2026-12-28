import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    request: "Puis-je voir l’agenda ?",
    connect: "Associer",
    notNow: "Pas maintenant",
    connected: "Associé",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/connections-in-chat")>;
