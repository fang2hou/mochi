import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    reply: "Répondre",
    archive: "Archiver",
    star: "Suivre",
    remove: "Supprimer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/tooltip")>;
