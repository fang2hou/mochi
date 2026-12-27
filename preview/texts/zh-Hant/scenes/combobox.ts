import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "臺",
    word: "臺北",
    stations: ["臺北車站", "臺北橋", "臺中車站", "臺南車站"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/combobox")>;
