import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    longName: "長檔名",
    retry: "失敗與重試",
    sizes: "尺寸",
    sizesNote: "過長的檔名會從中間省略，保留尾端的版本號、日期與副檔名。",
    picture: "圖片縮圖",
    uploading: "上傳中",
    preparing: "準備中",
    failed: "上傳失敗",
    scene: "多個檔案",
    sceneNote: "檔案上傳途中仍可隨時移除。",
    restore: "重新開始",
    tooLarge: "超過 20 MB 上限",
    contract: "服務合約書.pdf",
    expenses: "北區差旅報帳明細_2026_H2_定稿_v3.xlsx",
    slides: "董事會簡報.pptx",
    recording: "12月22日週會錄音.m4a",
    photo: "會議室白板紀錄.jpg",
    archive: "近三年發票彙整.zip",
  },
} satisfies FurtherTexts<typeof import("../../demos/attachment")>;
