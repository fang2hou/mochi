import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["Salle Érable", "Salle Cèdre", "Salle Bouleau"],
} satisfies FurtherTexts<typeof import("../../../scenes/select")>;
