import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    who: "Camille Laurent",
    what: "Gâteau dans la cuisine",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/notifications")>;
