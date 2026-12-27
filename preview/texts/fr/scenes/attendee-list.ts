import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    one: "Camille Laurent",
    other: "Sarah Benali",
    third: "Julien Pelletier",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/attendee-list")>;
