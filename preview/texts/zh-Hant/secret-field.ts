import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    saved: "已儲存狀態",
    invalid: "驗證遭拒",
    disabled: "已停用",
    sizes: "尺寸",
    key: "API 金鑰",
    save: "儲存",
    refused: "伺服器拒絕了這組金鑰，請確認是否已完整複製。",
    doNote: "只顯示末四碼，就足以辨識是哪一組金鑰。",
    dontNote: "金鑰儲存後，絕不再回傳完整內容。",
    advice: "設計建議",
  },
} satisfies FurtherTexts<typeof import("../../demos/secret-field")>;
