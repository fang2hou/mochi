import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { name: "사진 저장 공간", left: "5GB 남음", little: "1GB 남음" },
} satisfies FurtherTexts<typeof import("../../../scenes/meter")>;
