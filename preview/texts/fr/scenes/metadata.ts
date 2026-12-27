import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    when: ["Quand", "Vendredi 18 h", "Vendredi 19 h"],
    where: ["Où", "Pizzeria"],
    who: ["Qui", "Nous 12"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/metadata")>;
