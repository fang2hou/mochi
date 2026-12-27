import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    four: "4 位數",
    letters: "英數混合",
    check: "檢查驗證碼",
    checkNote:
      "可先輸入 482913 再嘗試其他驗證碼，發生錯誤後輸入下一碼即會重新開始。",
    label: "驗證碼",
    sent: "已寄送至 yating@example.com",
    wrong: "驗證碼不正確",
    right: "電子郵件已驗證",
    hidden: "隱藏輸入字元",
    pin: "PIN 碼",
    disabled: "停用",
    seat: "訂位代號",
    again: "重新開始",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-input")>;
