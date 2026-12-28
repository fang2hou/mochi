import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { courses: ["前菜", "主餐", "甜點", "咖啡"] },
} satisfies FurtherTexts<typeof import("../../../scenes/page-contents")>;
