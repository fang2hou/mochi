import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "採用或保留原樣",
    own: "使用者親手撰寫的句子",
    ownNote: "加上 own 之後，只有單獨點選該處變更才會取代使用者原本寫的文字。",
    words: "逐詞比對與整組替換",
    wordsNote:
      "文字預設會逐詞比對差異，加上 whole 則會將整個數值視為一體替換。",
    added: "整句新增與刪除",
    together: "一次處理多處連動修改",
    togetherNote: "摘要列會列出所有跟著變動的欄位與調整後的結果。",
    before: "工作坊定於週二 09:00 在 4 號會議室舉行。",
    after: "工作坊定於週四 09:00 在 4 號會議室舉行。",
    reason: "週二有兩位同仁出差。",
    ownBefore: "現場有手沖咖啡，請自備環保杯。",
    ownAfter: "現場備有咖啡與馬克杯。",
    ownReason: "新換的會議室附設茶水間。",
    price: "NT$36,000",
    priceAfter: "NT$29,800",
    lunch: "當日附午餐便當。",
    taxi: "已事先預約計程車。",
    title: "改至週四舉行",
    date: "日期",
    invitation: "邀請函內文",
    dateBefore: "3 月 9 日（週二）",
    dateAfter: "3 月 11 日（週四）",
    invitationBefore: "請於週五前確認出席。",
    invitationAfter: "請於週一前確認出席。",
    outcome: "全員皆可出席",
  },
} satisfies FurtherTexts<typeof import("../../demos/proposed-change")>;
