import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { names: ["제품", "리소스"], items: ["가이드", "강좌", "고객센터"] },
} satisfies FurtherTexts<typeof import("../../../scenes/navigation-menu")>;
