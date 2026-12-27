import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { names: ["產品", "資源"], items: ["使用指南", "課程", "說明中心"] },
} satisfies FurtherTexts<typeof import("../../../scenes/navigation-menu")>;
