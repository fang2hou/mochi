import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "尚未開始",
    basicNote: "執行前會先列出預計任務，點擊標題列即可收合。",
    stuck: "受阻狀態",
    finished: "已完成",
    finishedNote:
      "傳入 defaultOpen={false} 可預設只顯示進度摘要，展開後再看明細。",
    named: "自訂標題",
    scene: "逐步執行",
    again: "重新播放",
    title: "新進人員報到準備",
    check: "確認 3 位新進人員的部門分發",
    order: "向總務申請筆電與門禁卡",
    account: "開通內部系統帳號",
    mail: "擬定報到首日歡迎信",
    tell: "寄送首日行程表給各主管",
    missing:
      "正在等人資核發其中 1 位新人的員工編號，拿到後就會立即完成帳號開通。",
  },
} satisfies FurtherTexts<typeof import("../../demos/plan")>;
