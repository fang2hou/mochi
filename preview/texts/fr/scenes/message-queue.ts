import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["Écrire à l’équipe", "Commander repas", "Réserver salle"],
} satisfies FurtherTexts<typeof import("../../../scenes/message-queue")>;
