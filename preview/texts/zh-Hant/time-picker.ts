import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    start: "開始時間",
    empty: "未選取狀態",
    kept: "隱藏清除按鈕",
    keptNote: "設定 clearable={false} 後，已選時間可以變更，但無法清除。",
    limits: "範圍與間隔",
    limitsNote:
      "透過 min、max 與 step 設定可選清單，此處為 9:00 至 18:00 每 30 分鐘一項。",
    taken: "不可選時間",
    takenNote: "unavailable 回傳 true 的時間仍會顯示在清單中，但無法選取。",
    inField: "在表單中使用",
    inFieldNote:
      "標籤、說明、錯誤訊息、name、required 與重設的用法與其他表單欄位相同。",
    reminder: "每日提醒",
    reminderHelp: "每個工作日於此時間發送",
    needTime: "請選擇時間",
    save: "儲存",
    clearIt: "重設",
    dayAndTime: "日期與時間",
    day: "日期",
    time: "時間",
    disabled: "停用",
    langs: "多語言格式",
    advice: "使用建議",
    adviceDo1: "使用符合日常規劃習慣的間隔，例如 15 或 30 分鐘。",
    adviceDont1: "不要提供逐分鐘的選項，清單過長會難以瀏覽。",
    adviceDo2: "需要開始與結束時間時，請使用 TimeRangePicker 以維持時長連動。",
    adviceDont2: "不要為同一個預約並排放置兩個時間選擇器。",
    end: "結束時間",
  },
} satisfies FurtherTexts<typeof import("../../demos/time-picker")>;
