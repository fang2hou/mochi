import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "À mardi au café habituel.",
    after: "À jeudi au café habituel.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/proposed-change")>;
