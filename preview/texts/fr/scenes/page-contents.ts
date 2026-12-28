import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { courses: ["Entrées", "Plats", "Desserts", "Café"] },
} satisfies FurtherTexts<typeof import("../../../scenes/page-contents")>;
