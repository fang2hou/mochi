import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    first: "感謝今天\n抽空來訪。",
    more: "繼續閱讀",
    rest: "茶水間的餅乾\n已經被拿光了。",
    last: "期待下次見面。",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/collapsible")>;
