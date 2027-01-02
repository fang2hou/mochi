import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    example: "修好折扣計算並提交",
    exampleReviewing: "逐處檢視修改",
    project: "民宿訂房網站",
    wish: "住 3 晚時，會員折扣比櫃台收據多 2 元。應該是 NT$4,441，現在是 NT$4,443，請修一下。",
    plan: [
      "找到處理小數的地方",
      "只在合計上取整數一次",
      "用收據上的金額測試",
      "同步價格表與說明",
    ],
    steps: {
      read: "讀完 price.ts",
      find: "搜尋「discount」，在 4 個檔案中找到",
      round: "改了 price.ts 的捨入方式",
      check: "把測試的預期值改成收據金額",
      fail: "執行測試，1 項失敗",
      again: "把 price.ts 改成無條件捨去",
      cases: "補上住 1 到 3 晚的測試",
      pass: "執行測試，全部通過",
      row: "在價格表裡加了折扣列",
      columns: "把價格表改回兩欄",
      note: "更新了 README 的說明",
    },
    doing: {
      read: "正在讀 price.ts",
      find: "正在搜尋「discount」",
      round: "正在修改 price.ts",
      check: "正在修改測試的預期值",
      fail: "正在執行測試",
      again: "正在再次修改 price.ts",
      cases: "正在補上測試",
      pass: "正在執行測試",
      row: "正在修改價格表",
      columns: "正在調整價格表的欄位",
      note: "正在更新 README",
    },
    byHand: {
      fail: "手動驗算後，仍然多 1 元",
      pass: "手動驗算，與收據金額一致",
    },
    running: "正在處理",
    ran: (count: number) => `已完成 ${count} 個步驟`,
    step: (step: number) => `步驟 ${step}`,
    changes: {
      round: {
        label: "只取整數一次",
        reason:
          "原本每晚各自四捨五入，住 3 晚就多了 2 元。現在只對合計處理一次，並和收據一樣捨去零頭。",
        first: "只對合計四捨五入一次。",
        outcome: "住 3 晚得到 NT$4,442，測試沒有通過",
        outcomeByHand: "住 3 晚得到 NT$4,442，仍然多 1 元",
        redone: "不再另外寫函式，直接在計算合計的地方捨去零頭。",
      },
      check: {
        label: "測試的預期值",
        reason: "這項測試原本把算錯的結果當成正確金額。",
      },
      cases: {
        label: "住 1 到 3 晚的測試",
        reason: "確認不管住幾晚，金額都和收據一元不差。",
        redone: "加上住 7 晚的情況，確認住得久也不會有誤差。",
      },
      row: {
        label: "折扣列",
        reason: "已經沒有每晚的折扣，改成在合計上方用一列顯示。",
        redone: "列名裡也寫上了折扣比例。",
      },
      columns: {
        label: "價格表的欄寬",
        reason: "折扣欄已經拿掉，改成適合剩下的兩欄。",
      },
      note: {
        label: "README 的說明",
        reason: "這裡還寫著每晚各自四捨五入。",
      },
    },
    leave: "可以執行 price.test.ts 裡的測試嗎？",
    answer: "共有 6 處修改。住 3 晚的折扣現在是 NT$4,441，與收據一致。",
    answerByHand:
      "共有 6 處修改。照計算，住 3 晚的折扣是 NT$4,441，但還沒有執行測試。",
    chat: "代理",
    askAgent: "請代理修改",
    placeholder: "想改什麼？",
    onlyHere: "選取一處修改，再要求換一種寫法，我就只改那裡。",
    asked: (label: string, why: string) => `${label}：${why}`,
    redone: "改好了，請在程式碼裡看看。",
    files: "檔案",
    changed: "有修改",
    all: "全部",
    nothing: "還沒有修改",
    beside: "左右對照",
    wrap: "長行自動換行",
    takeFile: "採用此檔案",
    follow: "回到正在改的地方",
    needsLeave: "執行測試需要你的許可",
    open: (count: number) => `${count} 則建議`,
    leaveAll: "全部保留原樣",
    toSummary: "查看摘要",
    terminal: "測試",
    closeTerminal: "關閉測試結果",
    runs: (run: number, isFailed: boolean) =>
      `第 ${run} 次 ${isFailed ? "失敗" : "通過"}`,
    done: (taken: number, left: number) =>
      left === 0
        ? `已採用 ${taken} 處修改。`
        : `已採用 ${taken} 處，${left} 處保留原樣。`,
    unchanged: "程式碼保持原樣。",
    filesName: "檔案",
    linesName: "行",
    testsName: "測試",
    untested: "未執行",
    testsBefore: (all: number) => `檢視前 ${all} 項全部通過`,
    retest: {
      doing: "正在依採用的內容重新執行測試",
      done: (failed: number) =>
        failed === 0
          ? "依採用的內容重新執行測試，全部通過"
          : `依採用的內容重新執行測試，${failed} 項失敗`,
    },
    message: "提交訊息",
    commitText:
      "會員折扣只捨入一次\n\n不再每晚四捨五入，改成對整段住宿的合計捨去零頭。",
    commit: "提交",
    mend: "幫我修好",
    commitAnyway: "仍要提交",
    wouldPass: (labels: readonly string[]) =>
      `${labels.map((label) => `「${label}」`).join("和")}照我的建議修改，測試就會通過。`,
    mending: {
      doing: (labels: readonly string[]) =>
        `正在修改${labels.map((label) => `「${label}」`).join("和")}`,
      done: (labels: readonly string[]) =>
        `改好了${labels.map((label) => `「${label}」`).join("和")}`,
    },
    committed: "已提交",
    close: "關閉",
  },
} satisfies FurtherTexts<typeof import("../../demos/coding-with-agent")>;
