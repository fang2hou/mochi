import {
  createCommand,
  componentsJson,
  listCommand,
  themeImports,
} from "../../../tooling/agent-setup";
import { brand, installCommand, setupCommand } from "../../../tooling/brand";
import { block, repositoryAddress, skillAgents } from "../../src/agent-prompt";
import { perAgent } from "../../src/agent-setup-texts";
import type { FurtherTexts } from "../../src/define-texts";

export default {
  openingTexts: {
    line: "手感柔軟有彈性的 React 元件",
    ground: "操作反應即時，轉場細膩，是為新世代 Agent 應用打造的 UI 套件。",
    start: "開始使用",
    folder: "設定元件路徑",
    folderNote:
      "在專案根目錄建立 components.json，指定 shadcn CLI 存放元件檔案的位置。",
    add: "安裝元件",
    addNote: "可一次安裝全部元件，或只挑選需要的單一元件。",
    theme: "匯入設計 token 與基礎樣式",
    themeNote: "在進入點檔案頂端匯入一次即可，各元件會自行載入所需的 CSS。",
    dark: "啟用深色模式",
    darkNote:
      "頁面預設跟隨系統外觀；在任意元素加上 dark 或 light class，即可固定該區塊的深淺色模式。",
    closing: "如果喜歡這份麻糬般柔軟的手感，留顆 Star 能讓更多人遇見它。",
  },
  agentSetupTexts: {
    title: "交給 Agent 自動設定",
    lead: "將一段提示詞貼給 Claude Code、Codex 或常用的開發 Agent，即可自動設定 mochi、安裝 Skill 與 shadcn MCP 伺服器，並確認專案建置通過。",
    copy: "複製提示詞",
    read: "檢視提示詞",
    promptTitle: "安裝設定提示詞",
    close: "關閉",
    byHand: "手動設定",
    agent: "Agent",
    other: "其他",
    command: "指令",
    configuration: "設定內容",
    ask: "試著這樣問",
    skill: "Skill",
    skillText:
      "讓 Agent 了解該選用哪些元件、如何調整樣式與遵守設計規範，協助建立、修改並檢查頁面。",
    skillNote: perAgent({
      claude: "安裝至 .claude/skills。",
      codex: "安裝至 .agents/skills。",
      other: "執行時 CLI 會詢問要安裝到哪個 Agent 資料夾。",
    }),
    skillRequest: "用 mochi 做一個設定頁面",
    mcpText: "連接 shadcn MCP 伺服器，讓 Agent 自行搜尋並安裝 mochi 元件。",
    mcpNote: perAgent({
      claude:
        "寫入 .mcp.json。下次啟動 Claude Code 時請核准啟用 shadcn 伺服器。",
      codex: "寫入全域設定 ~/.codex/config.toml，重新啟動 Codex 後生效。",
      other:
        "請將此設定加入 Agent 的 mcpServers 設定檔（例如 Pi 的 .pi/mcp.json）。若工具採用自有格式（如 OpenCode），請參考該工具的 MCP 文件。",
    }),
    mcpRequest: `在 ${brand.repository} 裡找日期選擇器`,
  },
  prompts: ({
    manager,
    claude,
    codex,
    other,
  }) => `請在這個專案中設定 mochi，並一併安裝對應的 Agent Skill 與 MCP 伺服器。

mochi 是基於 Base UI 與原生 CSS 打造的 React 19 元件庫，透過 shadcn CLI 將元件原始碼直接複製進專案中。
原始碼儲存庫：${repositoryAddress}
線上預覽：${brand.site}

基本原則
- 先檢查專案現況，並遵循既有的目錄結構與開發慣例。
- 覆寫、替換或刪除任何檔案與設定前，或是修改專案目錄以外的內容前，都請先詢問我。
- 絕對不要加上 --overwrite。若 CLI 詢問是否覆寫檔案，請回答 no 並將差異（diff）顯示給我看。
- 下方指令預設使用 ${manager}。若專案的 lockfile 屬於其他套件管理工具，請改用對應的指令（bunx、pnpm dlx 或 npx）。若沒有 lockfile，在已安裝 ${manager} 的環境下請使用它，否則改用機器上現有的套件管理工具。
- 確認系統已安裝 git。
- 不要建立任何 git commit。

1. 檢查專案環境
mochi 需要 React 19、TypeScript，以及支援匯入 CSS 的打包工具（如 Vite 或 Next.js）。若此資料夾內尚未建立 React 應用程式，請先詢問我，經確認後再用以下指令建立專案並安裝相依套件：
${block(createCommand(manager))}

2. 加入 mochi
若專案使用 Tailwind CSS v4，請依 A 操作；否則請依 B 操作。

A. 使用 Tailwind CSS v4
請在專案根目錄執行下方指令。腳本會加入元件、串接匯入 Tailwind 的樣式表，並在 AGENTS.md 加入一段標記好的設計規範區塊。僅在沒有 components.json 時才會建立該檔案，且不會在專案中留下腳本自身的檔案。
${block(setupCommand(manager, "button"))}
- 頁面預設會保留原有的字型、字級與捲動方式。若是新建立的應用程式，請先詢問我是否要讓 mochi 套用整頁樣式；若需要請加上 --page。
- 若我不希望修改 AGENTS.md 或 CLAUDE.md，請加上 --no-agents。
- 請將腳本最後印出的提示顯示給我看，並先詢問我再依提示處理。請勿自行匯入 tokens.css 或 base.css。

B. 未使用 Tailwind CSS v4
若專案根目錄尚無 components.json，請以下方內容建立。元件會放在 aliases 指定的資料夾（若專案原始碼不在 src，請自行調整 src/ui 路徑）：
${block(componentsJson, "json")}
若 components.json 已經存在，請保留原檔不要修改，並在下方指令加上 --path src/mochi，同時配合調整後續的匯入路徑。
${block(`${installCommand(manager, "button")} --yes`)}
在應用程式的進入點檔案（例如 src/main.tsx，Next.js 則為 app/layout.tsx）匯入一次設計 token 與基礎樣式；若專案有使用 Tailwind v3，請放在 Tailwind 之後、專案自有樣式表之前：
${block(themeImports, "ts")}

無論採用哪種方式，都請將 <html> 的 lang 屬性設為應用程式實際使用的介面語系。

3. 安裝 Skill
若先前已安裝過 mochi Skill，執行此指令會覆蓋舊檔，請先詢問我。請依你所屬的 Agent 執行對應指令：
- Claude Code：${claude.skill}
- Codex：${codex.skill}
- 其他 Agent：${other.skill} --agent <name> --yes
請在 ${skillAgents} 查詢對應的 <name>。

4. 連接 shadcn MCP 伺服器
shadcn MCP 伺服器會直接從 GitHub 讀取 mochi，因此不需要在 components.json 額外設定自訂 registry。若環境中已設定過 shadcn 伺服器，請維持現狀。
- Claude Code：${claude.mcp}
- Codex：${codex.mcp}
此指令會修改專案外的 ~/.codex/config.toml，執行前請先詢問我。
- 其他 Agent：若使用 mcpServers 設定檔，請將下方設定合併進去，切勿移除既有的伺服器設定：
${block(other.mcp, "json")}
若採用其他設定格式（如 OpenCode），請依照該工具的文件加入相同的伺服器。

5. 驗證設定結果
- 執行 ${listCommand(manager)}，確認能列出 mochi 的元件清單。
- 確認步驟 3 輸出的資料夾內存在 SKILL.md。
- 執行型別檢查與正式環境建置（production build），確認兩者皆順利通過。
- 若需要重新啟動工具或手動核准 MCP 伺服器才能生效，請提醒我；若伺服器已啟用，請嘗試在 ${brand.repository} 中查詢 dialog 元件作為測試。

完成後，請列出你新增或修改的檔案、略過的步驟，以及需要我接手處理的事項。之後使用 mochi 開發介面前，請務必先閱讀 mochi Skill。`,
  wallTexts: {
    basics: "基礎",
    save: "儲存",
    saving: "儲存中",
    saved: "已儲存",
    cancel: "取消",
    remove: "刪除",
    removeTitle: "確定要刪除這筆資料？",
    removeText: "刪除後無法復原。",
    removeIt: "刪除",
    mail: "電子郵件",
    message: "訊息",
    messageHint: "請輸入需要協助的內容",
    team: "部門",
    teams: ["業務", "財務", "營運", "工程"],
    show: "欄位",
    columns: ["負責人", "到期日", "優先順序"],
    period: "期間",
    periods: ["日", "週", "月"],
    badges: ["已完成", "進行中", "待辦"],
    checkBox: "核取方塊",
    radios: "單選按鈕",
    switch: "開關",

    chat: "查詢公司文件",
    example: "展示",
    question: "如果要終止維護合約，最晚要在幾天前通知？",
    answers: [
      {
        text: "需在續約日至少 60 天前以書面提出通知。",
        source: 1,
      },
      {
        text: "逾期未通知則會依原條件自動續約一年。",
        source: 2,
      },
    ],
    sources: [
      {
        title: "系統維護合約",
        place: "第 8 條 合約期間",
        excerpt: "任一方如不擬續約，應於期滿至少 60 日前以書面通知他方。",
      },
      {
        title: "合約管理辦法",
        place: "第 12 頁",
        excerpt: "未於期限內提出不續約通知者，合約將依原條件自動展延一年。",
      },
    ],
    draft: "可以順便幫我擬一份不續約通知嗎？",
    reply:
      "以下為草稿：「本公司與貴公司簽訂之系統維護合約將於本期屆滿後不再續約，特此通知。」寄件地址列於合約末頁。",
    unknown: "此展示採用預設回覆，你輸入的內容只會留在瀏覽器中。",
    attach: "附加檔案",
    scope: "搜尋範圍",
    scopes: ["合約", "公司規章", "會議記錄"],

    run: "產生報價單",
    steps: [
      { plan: "讀取詢價需求", result: "200 組，月底前交貨" },
      {
        plan: "比對過往相似報價",
        result: "找到 3 筆相符紀錄",
        detail: "皆為同一料號，數量介於 150 至 300 組之間。",
      },
      {
        plan: "確認最新單價",
        result: "每組 NT$280",
        detail: "10月起調整為每組 280 元。",
      },
      { plan: "草擬報價單", result: "報價單.pdf 已就緒" },
      { plan: "核對總金額", result: "金額核對無誤" },
    ],
    quote: "報價單.pdf",
    writingQuote: "產生中",
    runAgain: "重新執行",

    approval: "報價助理",
    approvalState: {
      open: "待核准",
      allowed: "已寄出",
      refused: "已取消",
    },
    ask: "要透過電子郵件將這份報價單寄給客戶嗎？",
    mailFacts: [
      ["收件人", "周佩珊"],
      ["主旨", "貴公司詢價報價單"],
      ["附件", "報價單.pdf"],
      ["總金額", "NT$56,000"],
    ],
    allow: "核准寄出",
    refuse: "不要寄出",
    allowed: "已寄出郵件",
    refused: "未寄出郵件",

    create: "新增 Agent",
    agentName: "名稱",
    agentNameValue: "報價助理",
    instructions: "指示說明",
    instructionsValue:
      "讀取客戶詢價內容，依據過往報價單與目前價目表草擬報價單，效期 30 天。寄出前務必先請業務負責人核准。",
    toolbox: "可用工具",
    toolNames: ["搜尋文件", "建立報價單", "寄送郵件", "查詢行事曆"],
    createIt: "建立 Agent",
    creating: "建立中",
    created: "已建立",

    claims: "費用報帳",
    claimList: [
      { title: "臺北新竹高鐵票", person: "陳冠宇", amount: 580 },
      { title: "展覽攤位佈置", person: "許雅筑", amount: 18500 },
      { title: "教育訓練課程", person: "黃詩涵", amount: 4800 },
      { title: "客戶餐敘", person: "吳承翰", amount: 3600 },
    ],
    content: "事由",
    state: "狀態",
    amount: "金額",
    status: { waiting: "待審核", approved: "已核准", returned: "退回" },
    money: (value) => `NT$${value.toLocaleString("zh-TW")}`,
    chooseAll: "選取所有待審核報帳",
    choose: (title) => `選取「${title}」`,
    chosen: (count) => `已選 ${count} 筆`,
    approve: "核准",
    approving: "核准中",
    approved: "已核准",

    enquiries: "客戶洽詢",
    enquiriesOf: (count) => `${count} 筆洽詢`,
    unit: "本月",
    change: "增加 12%",
    byMonth: "依月份",
    byTeam: "依部門",
    enquiryTeams: ["業務", "客服", "財務", "營運"],
    view: "分組方式",
    byAgent: "AI 處理",
    byPerson: "專人處理",

    members: "成員",
    invite: "邀請",
    inviting: "傳送中",
    invited: "已寄出邀請",
    inviteMail: "受邀者的電子郵件",
    pending: "已邀請",
    roleOf: (name) => `${name}的角色`,
    roles: { admin: "管理員", editor: "編輯者", viewer: "檢視者" },

    settings: "通知設定",
    finished: "Agent 完成任務時通知我",
    asked: "需要我核准時通知我",
    digest: "每週寄送電子郵件摘要",
    sound: "播放通知音效",
    volume: "音量",

    event: "團隊搗麻糬聚會",
    going: (count) => `${count} 人參加`,
    answer: "出席回覆",
    yes: "參加",
    maybe: "不確定",
    no: "不參加",
    you: "你",
    people: [
      { name: "林佳穎", team: "設計" },
      { name: "陳冠宇", team: "工程" },
      { name: "黃詩涵", team: "產品" },
      { name: "張哲維", team: "設計" },
      { name: "許雅筑", team: "公關" },
      { name: "吳承翰", team: "工程" },
      { name: "鄭宇珊", team: "設計" },
      { name: "劉柏均", team: "產品" },
    ],

    skill: "Agent Skill",
    request: "用 mochi 做一個設定頁面",
    done: [
      "已安裝 Switch 與版面配置元件",
      "已套用巢狀圓角 token 設定卡片樣式",
      "已檢查標籤、焦點狀態與深色模式",
    ],
  },
} satisfies FurtherTexts<
  typeof import("../../src/texts") &
    typeof import("../../src/agent-setup-texts") &
    typeof import("../../src/agent-prompt") &
    typeof import("../../src/wall-texts")
>;
