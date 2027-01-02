import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    withActions: "回覆操作",
    writing: "串流輸出",
    withFile: "附帶檔案",
    withSources: "步驟與引用來源",
    turns: "使用者與 Agent",
    turnsNote: "",
    file: "12月22日規劃會議記錄.docx",
    ask: "幫我看一下這份會議記錄，把下週前要完成的事列出來。",
    answer: "會中一共討論了 5 件事，其中 2 項需要在下週前完成：",
    point1: "重送報價單。",
    rest1: "由許雅筑負責，將維護費用拆成獨立品項，於 12月29日前寄給客戶。",
    point2: "保留活動場地。",
    rest2: "由陳冠宇負責，先預留兩天都能容納 80 人的會議室。",
    close:
      "場地年底會提早休假，建議先打電話去留位子。另外 3 項等 1 月開會再討論即可。",
    step1: "已讀取完整會議記錄",
    step2: "已查詢行事曆確認負責人",
    step3: "已確認場地 12 月休假時間",
    minutesTitle: "12月22日規劃會議",
    minutesPlace: "附加檔案",
    minutesExcerpt:
      "許雅筑需於 12月29日前重送報價單，並將維護費用拆為獨立品項。",
    venueTitle: "場地租借須知",
    venuePlace: "團隊共用雲端硬碟",
    venueExcerpt: "如需保留會議室請來電預約，年底最後營業日為 12月28日。",
    scene: "串流對話串",
    sceneNote: "產生回覆時傳入 streaming，避免完成後下方操作列造成版面位移。",
    question: "出差費用最晚什麼時候要報帳？",
    reply:
      "回程後 10 天內送出即可。發票或收據拍照上傳就可以，只要日期和金額清楚即可。如果是月底出差，趕在當月結帳日前送出，下個月發薪就會一起入帳。",
    nextQuestion: "如果收據弄丟了怎麼辦？",
    nextReply:
      "請先向店家詢問能不能補開。如果無法補發，請填寫支出證明單，註明日期、金額、店家名稱與原因，請主管簽名後交給財會。刷卡付款的話建議附上卡單明細，審核會比較快。",
    citing: "附來源的回覆",
    citingNote:
      "內文中的 [1] 會在編號完整後變成來源標記。按「重試」可查看產生過程。",
    cited:
      "報價單要在 12 月 29 日前重新提交，維護費用另外列出。[1] 場地只接受電話預約。[2]\n\n場地年底營業到 28 日，建議先打電話，兩件事就都能在放假前辦完。[1][2]",
  },
} satisfies FurtherTexts<typeof import("../../demos/message")>;
