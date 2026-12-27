import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    atRest: "待命",
    workingTitle: "處理中",
    doneTitle: "已完成",
    thinking: "等待圓點",
    check: "完成勾號動畫",
    states: "三種狀態",
    statesNote:
      "按鈕在待命、處理中與已完成之間會維持固定寬度，不會推擠旁邊的控制項。",
    saveChanges: "儲存變更",
    copy: "複製",
    rewrite: "改寫",
    alone: "獨立使用",
    drafting: "撰寫草稿中",
    working: "處理中",
    again: "重播一次",
    scene: "非同步操作回饋",
    sceneNote: "點擊任一按鈕即可預覽載入指示器、完成勾號與外框微光動畫。",
    saving: "儲存中",
    saved: "已儲存",
    copyMinutes: "複製會議記錄",
    copying: "複製中",
    copied: "已複製",
    summarise: "產生摘要",
    writing: "整理中",
    written: "已完成",
  },
} satisfies FurtherTexts<typeof import("../../demos/feedback")>;
