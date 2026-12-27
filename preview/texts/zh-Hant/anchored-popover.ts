import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    app: "自訂定位目標",
    appNote:
      "可在程式碼中指定任意元素開啟彈出面板；按 Esc 即可關閉並將焦點移回原處。",
    draft: "搭配表單",
    draftNote: "點擊面板外部不會自動關閉，避免輸入到一半的內容遺失。",
    menu: "從選單開啟",
    menuNote:
      "由選單項目開啟時，焦點會直接移入彈出面板，而不會回到選單的觸發元素。",
    text: "文字選取範圍",
    textNote: "反白選取文字後，彈出面板會定位在選取範圍上方。",
    remove: "刪除會議",
    removeTitle: "要刪除這場會議嗎？",
    which: "3 月份例會",
    cancel: "取消",
    removeIt: "刪除",
    saveTemplate: "存為範本",
    templateName: "範本名稱",
    weekly: "每週例會",
    giveUp: "取消",
    save: "儲存",
    actions: "操作",
    addComment: "新增留言",
    comment: "留言",
    commentText: "選單關閉後，焦點會直接停在這裡。",
    passage:
      "我們會依 40 人一年期合約更新報價單，預計 4 月第二週上線，前兩週先由業務部開始導入。反白選取這段文字中的任意範圍，即可試用格式工具列。",
    chosen: "已選取文字",
    bold: "粗體",
    marker: "螢光筆",
  },
} satisfies FurtherTexts<typeof import("../../demos/anchored-popover")>;
