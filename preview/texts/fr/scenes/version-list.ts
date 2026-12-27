import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    shorter: "Plus court",
    nicer: "Ton plus chaleureux",
    first: "Premier jet",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/version-list")>;
