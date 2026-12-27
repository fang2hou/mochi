import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { shorter: "精簡篇幅", nicer: "語氣更親切", first: "初稿" },
} satisfies FurtherTexts<typeof import("../../../scenes/version-list")>;
