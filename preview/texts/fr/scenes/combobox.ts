import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "B",
    word: "Bel",
    stations: ["Belleville", "Belfort", "Bordeaux", "Brest"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/combobox")>;
