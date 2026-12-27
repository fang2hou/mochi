import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { photo: "Sortie.jpg", file: "Devis salle.pdf" },
} satisfies FurtherTexts<typeof import("../../../scenes/attachment")>;
