import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "已完成",
    basicNote: "執行完成後會自動收合成摘要列，點擊即可展開明細。",
    running: "執行中",
    failed: "執行失敗",
    list: "僅顯示步驟清單",
    listNote: "外層容器已有標題時，可單獨渲染步驟清單。",
    scene: "即時執行過程",
    again: "重新播放",
    export: "已匯出 11 月應收發票",
    compare: "已逐筆比對發票與入帳紀錄",
    comparing: "正在逐筆比對發票與入帳紀錄",
    find: "找出 3 筆逾期未付發票",
    finding: "正在檢查逾期未付發票",
    looked: "已查詢客戶聯絡窗口",
    drafted: "已擬好催款提醒信",
    lookup: "查詢客戶聯絡窗口",
    lost: "無法查詢客戶聯絡窗口",
    draft: "擬定催款提醒信",
    found: "128 筆發票中已有 125 筆入帳，其餘 3 筆已逾期超過 30 天。",
    noAccess: "目前沒有查看客戶資料的權限，待管理員開通後即可從這裡繼續執行。",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-steps")>;
