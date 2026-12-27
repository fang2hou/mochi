import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "已完成",
    basicNote:
      "子 Agent 完成後會顯示結論報告，並將執行步驟收合為可展開的一列。",
    open: "保持展開",
    running: "執行中",
    failed: "執行失敗",
    scene: "多個子 Agent 協作",
    again: "重新播放",
    venue: "場地",
    venueText: "尋找車站附近可容納 40 人的會議空間",
    collecting: "正在蒐集車站步行 10 分鐘內的場地",
    collected: "已找到 12 個車站步行 10 分鐘內的場地",
    checking: "正在確認 3月14日有空的場地",
    checked: "其中 4 個場地 3月14日有空",
    venueResult:
      "共有 4 個場地符合需求，最划算的是活動中心第 1 會議室，半天租金 3,000 元。",
    lunch: "午餐",
    lunchText: "比較 3 家便當外送廠商",
    looking: "正在尋找可外送 40 個便當的廠商",
    looked: "已找到 3 家可外送 40 個便當的廠商",
    asking: "正在詢問過敏原客製方式",
    asked: "已確認過敏原客製方式",
    comparing: "正在比較各家便當單價",
    compared: "已比較各家便當單價",
    lunchResult:
      "3 家都可以在前一天中午前調整數量，其中只有 1 家提供無蛋、無麩質餐點。",
    material: "資料整理",
    materialText: "彙整去年的活動回饋問卷",
    searched: "已在共用資料夾找到問卷檔案",
    locked: "無法開啟去年的回饋問卷檔",
    materialResult:
      "檔案設有密碼保護。這份檔案去年是由許雅筑建立的，可以請她協助開啟。",
  },
} satisfies FurtherTexts<typeof import("../../demos/sub-agent")>;
