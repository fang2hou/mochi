import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inHand: "逐處決定是否採用",
    inHandNote: "原因寫在修改上方，按鈕在下方。採用前可以自己改寫。",
    floor: "只對合計捨去一次零頭。",
    name: "替折扣比例取了名字。",
    screen: "在修改畫面中查看",
    beside: "左右對照兩個版本",
    attempts: "重做後的修改與先前的寫法",
    attemptsNote:
      "用 earlier 傳入先前的寫法，就能來回比較。先前的只能檢視，能採用的是最新一版。",
    first: "對合計四捨五入。",
    outcome: "住 3 晚會多 1 元",
    second: "和收據一樣捨去零頭。",
    working: "代理正在改寫",
    workingReason: "正在換一種寫法。",
    lines: "沒有修改的程式碼與醒目顯示的行",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-changes")>;
