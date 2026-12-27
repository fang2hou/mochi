import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    rooms: ["Atelier", "Verrière", "Cèdre"],
    seats: ["8 places", "4 places", "12 places"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/carousel")>;
