import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    surfaces: "基本用法",
    disabled: "停用",
    scene: "設定列表",
    surfacesNote: "預設可同時展開多個項目。",
    linesNote:
      "在卡片內可改用分隔線樣式；傳入 multiple={false} 則一次只展開一項。",
    lines: "分隔線樣式",
    q1: "受邀成員有哪些權限？",
    a1: "預設可瀏覽共用文件並留言。若需開放編輯，請至成員列表調整身分。",
    q2: "可以隨時更換付款方式嗎？",
    a2: "隨時都可以，新的付款方式會從下一期帳單開始生效。",
    q3: "退租後資料會如何處理？",
    a3: "資料會保留 30 天供你還原，期滿後將全數刪除。",
    reissue: "補開發票",
    soon: "即將推出。",
    workspace: "工作區設定",
    twelve: "12 人",
    members: "成員",
    membersText: "2 位管理員、6 位編輯者、4 位檢視者。",
    payment: "帳務與付款",
    paymentText: "下期扣款日為 1月5日，電子發票將於隔日寄出。",
    check: "待確認",
    security: "安全性",
    securityText: "尚有 3 位成員未完成兩步驟驗證設定。",
  },
} satisfies FurtherTexts<typeof import("../../demos/accordion")>;
