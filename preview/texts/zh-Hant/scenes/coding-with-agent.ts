import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    failed: "1 項測試失敗",
    fixed: "改好了捨入方式",
    now: "正在重新測試",
    then: "測試全部通過",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/coding-with-agent")>;
