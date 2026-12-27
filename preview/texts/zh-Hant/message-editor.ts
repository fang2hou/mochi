import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "原地編輯",
    basicNote:
      "點擊訊息旁的編輯按鈕即可修改內容，按 Enter 重新送出，按 Esc 取消。",
    versions: "切換歷史版本",
    scene: "修改並重新送出",
    sceneNote: "修改後可前後切換訊息的舊版本，對照不同提問下的回覆。",
    first: "出差旅費可以報帳嗎？",
    firstAnswer: "可以，交通與住宿費用皆依實際支出實報實銷。",
    second: "住宿費每晚有上限嗎？",
    secondAnswer: "有，每晚上限為 3,500 元。",
    other: "更新後的回覆會顯示在這裡。",
  },
} satisfies FurtherTexts<typeof import("../../demos/message-editor")>;
