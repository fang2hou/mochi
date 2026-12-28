import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { courses: ["전채 요리", "메인 요리", "디저트", "커피"] },
} satisfies FurtherTexts<typeof import("../../../scenes/page-contents")>;
