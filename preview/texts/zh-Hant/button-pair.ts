import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    arrow: "窄容器",
    stacked: "上下堆疊",
    basicNote: "",
    arrowNote:
      "寬度不足時，次要按鈕會收合成箭頭；滑鼠移入或取得焦點時顯示完整文字。",
    back: "返回列表",
    start: "開始會議",
    scene: "放入卡片",
    prepare: "準備開會",
    prepareText: "今日議程共 8 項，會議開始後仍可隨時新增。",
    width: "切換寬度",
  },
} satisfies FurtherTexts<typeof import("../../demos/button-pair")>;
