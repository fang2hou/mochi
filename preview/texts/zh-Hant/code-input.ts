import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    four: "4 位數",
    letters: "英數混合",
    check: "檢查驗證碼",
    checkNote:
      "可先輸入 482913 再嘗試其他驗證碼，發生錯誤後輸入下一碼即會重新開始。",
    app: "驗證器應用程式",
    appNote:
      '設定 source="authenticator" 後，密碼管理工具即可自動填入驗證碼，否則預設不會在此欄位顯示。',
    paste: "附貼上按鈕",
    pasteNote:
      '設定 pasteButton 後，輸入格後的按鈕可貼上已複製的驗證碼，即使同時設定 source="authenticator"，密碼管理工具也不會顯示。',
    appHint: "請輸入驗證器應用程式顯示的 6 位數驗證碼",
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
