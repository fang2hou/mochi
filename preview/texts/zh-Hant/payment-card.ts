import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    form: "卡片表單",
    formNote:
      "PaymentCardForm 會即時反映輸入內容，僅供原型設計使用；正式環境請改用金流商提供的託管輸入欄位。",
    hosted: "搭配託管欄位",
    hostedNote:
      "託管欄位不會公開完整卡號，請將金流商回傳的發卡組織與目前聚焦欄位傳入 network 與 focus。",
    networks: "發卡組織",
    networksNote:
      "依卡號自動判斷發卡組織，並對應套用標誌、卡面色調、卡號分組與安全碼長度。",
    code: "安全碼",
    codeNote:
      '傳入 focus="code" 時卡片會翻至背面；美國運通卡的安全碼則位於正面。',
    saved: "已儲存的卡片",
    savedNote: "傳入 last4 即可只顯示卡號末四碼。",
    selected: "已選取",
    expired: "已過期",
    sizes: "尺寸",
    list: "用於清單",
    listNote: 'size="mini" 適合放入清單列中。',
    custom: "自訂顏色與標誌",
    customNote: "color 設定卡面底色，marks 可傳入自訂圖樣以取代內建標誌。",
    errors: "錯誤狀態",
    numberError: "請確認卡號是否正確",
    expiryError: "此卡片已過期",
    holder: "CHEN YA-TING",
    work: "公司卡",
    private: "個人卡",
    expires: "08/29 到期",
    ended: "03/26 已過期",
    expiredBadge: "已過期",
    pay: "付款 NT$1,280",
    advice: "只顯示必要資訊",
    adviceDo: "已儲存的卡片只顯示末四碼。",
    adviceDont: "不要再次顯示完整卡號。",
    accepted: "Accepted networks",
    acceptedNote:
      "Until the number is recognized, the marks of the networks in accepted stand in a row. An empty list removes them.",
  },
} satisfies FurtherTexts<typeof import("../../demos/payment-card")>;
