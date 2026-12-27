import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { before: "À demain !", day: "Aujourd’hui", after: "Bonjour !" },
} satisfies FurtherTexts<typeof import("../../../scenes/marker")>;
