import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    allowed: "已核准",
    allowedAlways: "一律允許",
    refused: "已拒絕",
    scene: "基本核准",
    sceneNote: "使用者可一鍵核准或拒絕，也能先輸入替代指示。",
    instead: "例如：僅限本月",
    again: "重新詢問",
    mail: "我想寄信提醒 3 家客戶尚有未結清的請款發票。",
    mailFacts: [
      ["收件人", "3 家客戶的財會窗口"],
      ["主旨", "11 月份請款提醒"],
      ["預計寄出", "今天 15:00"],
    ],
    always: "提供一律允許選項",
    alwaysNote: "針對例行操作提供「一律允許」選項，省去每次重複確認。",
    command: "我需要執行這行指令來更新業績彙整表。",
    consent: "僅限同意或拒絕",
    consentNote:
      "像錄音同意這類只需要是非決定的情境，傳入 hideReply 即可隱藏文字輸入框。",
    record: "我想錄下這場會議，以便後續整理會議記錄。",
    calendar: "我想將下週的團隊例會從週二 10:00 改到週四 14:00。",
    calendarFacts: [["出席者", "許雅筑、陳冠宇及其他 4 人"]],
    share: "我想將報價單資料夾開放給公司外部人員存取。",
    shareFacts: [["檢視權限", "知道連結的所有人"]],
    folder: "我想將會議記錄儲存至「2026 規劃」資料夾。",
    said: "請改將各客戶自己的報價單轉成 PDF 分別寄出。",
    by: "許雅筑",
  },
} satisfies FurtherTexts<typeof import("../../demos/approval")>;
