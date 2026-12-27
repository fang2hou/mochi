import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    reload: "重新載入",
    each: "內建語系",
    eachNote:
      "元件內建文字支援英文、日文、中文、韓文與法文，並搭配對應的日期格式。",
    change: "切換語系",
    changeNote:
      "以 UiTextProvider 包住應用程式即可統一指定語系，也能透過個別 prop 覆寫單一文字。",
    language: "語言",
    one: "覆寫單一文字",
    without: "不使用 Provider",
  },
} satisfies FurtherTexts<typeof import("../../demos/ui-text")>;
