import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    own: "自訂面板動畫",
    ownNote:
      "將非 Base UI 的自訂元素包在 Presence 內，即可在掛載與卸載時套用進退場動畫。",
    panel: "自訂面板",
    stays: "面板會等到退場動畫播畢後才從 DOM 移除。",
    below: "向下展開",
    above: "向上展開",
    right: "向右展開",
  },
} satisfies FurtherTexts<typeof import("../../demos/presence")>;
