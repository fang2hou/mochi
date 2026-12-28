import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本",
    limits: "格式與大小限制",
    limitsNote: "不符合accept或maxBytes的檔案會列出原因，且不會傳給onFiles。",
    single: "單一檔案",
    disabled: "停用狀態",
    claim: "上傳收據",
    receipts: "收據",
    photo: "識別證照片",
    hotel: "飯店收據.pdf",
    train: "高鐵車票.jpg",
  },
} satisfies FurtherTexts<typeof import("../../demos/file-drop")>;
