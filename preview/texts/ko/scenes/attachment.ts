import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { photo: "야유회.jpg", file: "장소 견적서.pdf" },
} satisfies FurtherTexts<typeof import("../../../scenes/attachment")>;
