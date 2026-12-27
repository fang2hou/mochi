import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Appel avec la fleuriste",
    said: "Évitez juste ce qui sent trop fort, s’il vous plaît.",
    mark: "Pas de parfum fort",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/recording")>;
