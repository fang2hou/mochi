import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inline: "內嵌顯示",
    dialog: "對話框模式",
    dialogNote:
      '設定 hotkey="k" 後，在 Mac 按 ⌘K，其他系統按 Ctrl+K 即可開啟。',
    open: "開啟指令面板",
    pages: "巢狀頁面",
    pagesNote:
      "帶有 page 的項目會開啟同名的 CommandPage，輸入框為空時按 Backspace 或 Escape 可返回上一層。",
    recent: "最近使用",
    recentNote:
      "useRecentCommands 會將最近選取的指令儲存在瀏覽器的指定鍵值下。",
    async: "伺服器搜尋",
    asyncNote:
      "設定 shouldFilter={false} 後清單會直接顯示伺服器回傳的結果，傳入 loading 時顯示骨架畫面。",
    keywords: "關鍵字搜尋",
    keywordsNote:
      "keywords 內的詞彙也會納入比對，不分大小寫、重音符號、全形與半形及假名種類，輸入中的韓文音節也能即時比對。",
    goTo: "前往",
    calendar: "行事曆",
    members: "成員",
    invoices: "帳單",
    create: "新增",
    note: "新增筆記",
    event: "新增行程",
    invite: "邀請成員",
    settings: "設定",
    theme: "切換外觀",
    light: "淺色",
    dark: "深色",
    auto: "跟隨系統",
    assign: "指派給",
    people: ["陳冠宇", "林雅婷", "張哲維"],
    recentGroup: "最近使用",
    all: "所有指令",
    searchCustomers: "搜尋客戶",
    customers: [
      "禾豐食品",
      "海灣印刷",
      "青田診所",
      "晴川旅遊",
      "樟樹書房",
      "磐石五金",
    ],
    cities: ["台北", "高雄", "台中", "台南", "新竹", "桃園"],
    chosen: "上次執行",
    ran: "已執行範例指令",
    customer: "已選客戶",
    none: "尚無紀錄",
    keywordsHint: "試試「發票」",
    keywordsOf: {
      members: ["人員", "團隊", "同事"],
      invoices: ["發票", "付款", "請款"],
      theme: ["深色模式", "主題", "配色"],
      calendar: ["行程", "排程", "日期"],
    },
  },
} satisfies FurtherTexts<typeof import("../../demos/command")>;
