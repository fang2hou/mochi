import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["Clara", "Lucas", "Inès", "Théo"],
} satisfies FurtherTexts<typeof import("../../../scenes/chip")>;
