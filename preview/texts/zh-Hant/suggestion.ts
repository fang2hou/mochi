import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    prompt: "自訂送出提示詞",
    short: "報帳截止日",
    promptNote: "標籤上顯示簡短文字，點擊後則送出完整的提示詞字串。",
    grid: "開場建議提示詞",
    gridNote: "在新對話開始時，以等寬網格排列常見的起始提問。",
    minutes: "整理本週會議的決議重點",
    trip: "估算下週出差的旅費",
    mails: "還有哪些客戶的信還沒回？",
    expenses: "費用報帳什麼時候截止？",
    sent: "已送出",
    back: "返回建議清單",
    follow: "後續追問建議",
    followNote: "點擊任一建議後會收起清單，並直接作為下一則訊息送出。",
    answer:
      "費用報帳在每月 25 日截止；本月 25 日適逢行憲紀念日放假，請提前於 24 日（四）17:00 前送出。",
    late: "超過期限怎麼辦？",
    who: "由誰簽核？",
    remind: "前一天提醒我",
    disabled: "執行中狀態",
  },
} satisfies FurtherTexts<typeof import("../../demos/suggestion")>;
