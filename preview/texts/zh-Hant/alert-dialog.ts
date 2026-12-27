import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    danger: "高風險刪除操作",
    warning: "覆寫警告",
    locked: "執行中鎖定關閉",
    lockedNote: "操作完成前按鈕會維持停用，對話方塊也不會提前關閉。",
    confirm: "基本確認",
    confirmNote:
      "初始焦點預設停在取消按鈕，且點擊背景遮罩不會關閉，避免使用者誤觸確認。",
    end: "結束會議",
    endTitle: "要結束這場會議嗎？",
    endText: "結束後將停止錄音，並開始整理會議記錄。",
    endIt: "結束會議",
    remove: "刪除會議",
    removeTitle: "確定要刪除這場會議嗎？",
    removeText: "錄音檔與會議記錄都會永久刪除，無法復原。",
    removeIt: "刪除",
    overwrite: "覆寫內容",
    overwriteTitle: "要覆寫其他成員的修改嗎？",
    overwriteText: "其他成員在 3 分鐘前剛編輯過這份筆記。",
    overwriteIt: "覆寫",
    parts: "子元件組合",
    partsNote:
      "當 ConfirmDialog 的版面彈性不敷使用時，可改用 AlertDialog 各個子元件自由組合。",
    discard: "捨棄草稿",
    discardTitle: "要捨棄這份草稿嗎？",
    discardText: "剛剛輸入的筆記內容尚未儲存。",
    backToEdit: "繼續編輯",
    discardIt: "捨棄",
  },
} satisfies FurtherTexts<typeof import("../../demos/alert-dialog")>;
