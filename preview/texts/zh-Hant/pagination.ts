import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    few: "頁數較少",
    sizes: "尺寸",
    short: "簡短顯示",
    shortNote: '設定 form="short" 時只會顯示目前頁碼與總頁數。',
    narrow: "窄版自動切換",
    narrowNote: '預設為 form="auto"，當空間放不下頁碼時會自動改為簡短顯示。',
    links: "連結分頁",
    linksNote:
      "傳入 link 會將各頁碼繪製為超連結，讓每個頁面擁有獨立網址並可在新分頁開啟。",
    siblings: "增加相鄰頁碼數量",
  },
} satisfies FurtherTexts<typeof import("../../demos/pagination")>;
