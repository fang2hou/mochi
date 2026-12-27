import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "강",
    word: "강남",
    stations: ["강남역", "강남구청역", "강변역", "강동역"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/combobox")>;
