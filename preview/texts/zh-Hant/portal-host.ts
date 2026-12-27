import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    pip: "子母畫面視窗",
    follows: "iframe 內部",
    followsNote:
      "在 iframe 內開啟的彈出層會自動繪製於該 iframe 的文件中，不需另外加上 PortalHost。",
    pipNote:
      "以 PortalHost 包住浮動視窗的內容後，選單、工具提示與對話方塊才會繪製在該視窗內。",
    elapsed: "經過時間",
    elapsedText: "已進行 24 分鐘。",
    end: "結束會議",
    endTitle: "要結束會議嗎？",
    endText: "結束後將停止錄音。",
    back: "返回",
    endIt: "結束",
    actions: "操作",
    write: "新增筆記",
    later: "稍後跟進",
    inWindow: "會在此視窗內開啟",
    hint: "說明",
    other: "iframe 文件",
    openPip: "彈出獨立視窗",
    closePip: "放回原頁面",
    away: "目前顯示於浮動視窗中",
    missing: "此瀏覽器不支援 Document Picture-in-Picture。",
  },
} satisfies FurtherTexts<typeof import("../../demos/portal-host")>;
