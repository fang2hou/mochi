import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    link: "綁定會員卡",
    linkNote:
      "輸入任意 15 碼數字或點掃描按鈕即可測試，輸滿位數後會自動觸發 onCheck。",
    problems: "無法綁定的情況",
    problemsNote: "發生錯誤時卡號會保留在欄位中，不用重新輸入。",
    checkDigit: "輸入錯誤檢查",
    checkDigitNote:
      "只有在發卡方公開檢查碼規則時，才需設定 rule 的 check。這裡最後一碼應為 8。",
    unlinking: "解除綁定與復原",
    advice: "說清楚失敗原因",
    adviceDo: "明確指出無法綁定的原因，並保留已輸入的卡號。",
    adviceDont: "含糊的錯誤訊息加上被清空的欄位，只會讓人無從下手。",
    vague: "發生錯誤。",
    heading: "綁定會員卡",
    programme: "青杉點數",
    second: "澄港集點",
    shop: "木巷生鮮超市",
    linkIt: "綁定這張會員卡",
    linkedCards: "已綁定的會員卡",
    linkedSince: "2026 年 5 月 12 日綁定",
    linkedLater: "2026 年 9 月 3 日綁定",
    unlinked: "已解除綁定",
    unlink: "解除綁定",
    undo: "復原",
    currency: "TWD",
    points: 320,
    worth: 320,
  },
} satisfies FurtherTexts<typeof import("../../demos/member-link")>;
