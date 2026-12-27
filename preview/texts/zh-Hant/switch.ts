import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    sizeTitle: "尺寸",
    readOnly: "唯讀",
    withText: "搭配文字標籤",
    sizes: "尺寸與狀態",
    sizesNote: "",
    notices: "通知",
    disabled: "停用",
    scene: "會議偏好設定",
    transcript: "即時逐字稿",
    transcriptNote: "通話進行時同步將語音轉為文字",
    mail: "寄送會議摘要",
    mailNote: "會議結束後自動將重點寄給出席者",
    share: "對外分享連結",
    shareNote: "需由管理員開啟權限後才能使用",
  },
} satisfies FurtherTexts<typeof import("../../demos/switch")>;
