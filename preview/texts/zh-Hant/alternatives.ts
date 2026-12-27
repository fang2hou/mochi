import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    differences: "與目前選項比較差異",
    differencesNote:
      "以目前選取的項目為基準計算 differences，每次切換時差值都會隨之更新。",
    reasons: "附帶推薦理由",
    reasonsNote:
      "傳入 reason 會顯示助理標記；同一組最多只將一個項目設為 recommended。",
    gone: "選項已無法提供",
    goneNote: "設定 gone 會停用該項目並說明原因。",
    locked: "已選定",
    train: "往高雄列車",
    arrives: "11:59 抵達",
    arrivesLater: "12:29 抵達",
    earlier: "提早 30 分鐘",
    later: "延後 30 分鐘",
    cheaper: "−NT$140",
    dearer: "+NT$140",
    time: "建議時段",
    tuesday: "1月26日 週二",
    wednesday: "1月27日 週三",
    best: "全員有空，且沒人早於 9:00 開會",
    straight: "全員有空，冠宇剛結束上一場會",
    hotel: "飯店",
    pier: "灣畔行旅",
    pierNote: "距客戶 12 分鐘",
    chandler: "澄隅飯店",
    chandlerNote: "距客戶 16 分鐘",
    mill: "禾街商旅",
    millNote: "距客戶 25 分鐘",
    soldOut: "已滿房",
    millCheaper: "−NT$600",
  },
} satisfies FurtherTexts<typeof import("../../demos/alternatives")>;
