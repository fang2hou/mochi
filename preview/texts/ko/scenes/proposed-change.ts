import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: "화요일에 늘 보던 곳에서 봬요.",
    after: "목요일에 늘 보던 곳에서 봬요.",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/proposed-change")>;
