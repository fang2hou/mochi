import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    fields: "逐項覆核待確認欄位",
    fieldsNote:
      "useReview 會管理各欄位的確認狀態與順序，確認完一欄後焦點會自動移往下一欄。",
    groups: "長表單分組顯示",
    groupsNote: "group 相同的項目會歸在同一組。",
    done: "全部確認完畢",
    checkNext: "確認下一項",
    name: "公司名稱",
    nameValue: "杉嶼紙業股份有限公司",
    street: "街道地址",
    streetValue: "工業區三十八路215號",
    streetBefore: "海港路88號",
    streetAsks: "對方於 6 月遷址，系統裡仍是舊地址。",
    city: "縣市鄉鎮",
    cityValue: "臺中市西屯區",
    phone: "電話",
    phoneValue: "04-2355-0178",
    phoneOther: "04-2355-0173",
    phoneAsks: "合約表格與頁尾的最後一碼不一致，哪一個才是正確的？",
    terms: "付款期限",
    termsValue: "月結 30 天",
    termsOther: "月結 45 天",
    termsAsks: "合約載明月結 30 天，對方最新來信則提供月結 45 天。",
  },
} satisfies FurtherTexts<typeof import("../../demos/review-strip")>;
