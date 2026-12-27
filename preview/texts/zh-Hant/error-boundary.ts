import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    card: "放入卡片",
    dialog: "放入對話方塊",
    words: "自訂錯誤訊息",
    dialogNote:
      "對話方塊內的元件發生錯誤時會自動關閉並顯示 Toast 通知，下次開啟時重新嘗試渲染。",
    message: "目前無法載入用量資料",
    again: "重新載入",
    kept: "區塊內錯誤攔截",
    keptNote:
      "邊界內的元件發生錯誤時不影響頁面其餘部分，點擊重試只會重新渲染該區塊。",
    usage: "本月用量",
    usageText: "本月共建立 128 份文件。",
    raise: "觸發錯誤",
    custom: "自訂外框",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-boundary")>;
