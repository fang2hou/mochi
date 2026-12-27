import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    note: "Merci à tous !\nIl y a du gâteau.",
    more: "\nServez-vous !",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/textarea")>;
