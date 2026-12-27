import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "E-mail",
    hint: "Pour votre justificatif",
    error: "Manque-t-il « .fr » ?",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/field")>;
