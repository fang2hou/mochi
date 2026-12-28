import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    house: "Maison au bord du lac",
    nights: "3 nuits",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/holiday-stay")>;
