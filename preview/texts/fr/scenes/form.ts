import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "Nom",
    nameValue: "Camille",
    bring: "J’apporte",
    bringValue: "Clafoutis",
    send: "J’y serai",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/form")>;
