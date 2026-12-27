import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    sizes: "尺寸",
    basic: "基本用法",
    basicNote: "按一下 Tab 將焦點移至分頁列，再用左右方向鍵切換分頁。",
    switch: "切換檢視",
    withDisabled: "停用單一分頁",
    shortNames: "自動縮短名稱",
    shortIcons: "縮短為圖示",
    shortening: "空間不足時的縮短效果",
    listShort: "清單",
    talkShort: "講稿",
    scene: "側邊面板",
    sceneNote: "分頁列會填滿面板寬度；拖曳右下角可調整大小。",
    info: "會議資訊",
    list: "確認清單",
    listText:
      "上線前有 3 項待確認：正式上線日期、各工作項目負責人，以及既有系統串接方式。",
    digest: "重點摘要",
    digestText: "下個月上線前，先提供兩種報價方案給客戶評估。",
    talk: "逐字稿",
    talkText: "會議一開始先提到：「我們先聽聽第一線使用者的實際回饋。」",
    memo: "備註",
    memoText: "下次同步會議記得邀請工程部一起參與。",
    three: "上線前有 3 項待確認事項。",
    later: "重點摘要會在會議結束後產生。",
  },
} satisfies FurtherTexts<typeof import("../../demos/tabs")>;
