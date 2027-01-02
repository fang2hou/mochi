import {
  Check,
  Download,
  FilePlus2,
  FileText,
  GripVertical,
  History,
  MapPin,
  MessageSquarePlus,
  Pencil,
  Plus,
  Presentation,
  ScrollText,
  Trash2,
  Undo2,
} from "lucide-react";
import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { ChatThread, ChatThreadItem } from "../../registry/ui/chat-thread";
import { Composer } from "../../registry/ui/composer";
import { ContentTransition } from "../../registry/ui/content-transition";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { InlineEdit } from "../../registry/ui/inline-edit";
import { Marker } from "../../registry/ui/marker";
import { Message, MessageContent } from "../../registry/ui/message";
import { Page } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "../../registry/ui/page-header";
import { followPointer } from "../../registry/ui/pointer-drag";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import {
  ChangedText,
  ChangeSummary,
  ProposedChange,
} from "../../registry/ui/proposed-change";
import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "../../registry/ui/resizable";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { ShimmerText } from "../../registry/ui/shimmer-text";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Spinner } from "../../registry/ui/spinner";
import { StepTrack } from "../../registry/ui/step-track";
import { Suggestion, SuggestionList } from "../../registry/ui/suggestion";
import { useNarrow } from "../../registry/ui/use-narrow";
import { VersionList } from "../../registry/ui/version-list";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "資料作成", zh: "文档制作", en: "Document making" },
  group: "screens",
  topic: "assisted",
};

export const texts = defineTexts({
  ja: {
    exampleWhole: "依頼からダウンロードまで",
    exampleReviewing: "提案された変更を確認する",
    newDocument: "新しい資料",
    startTitle: "どんな資料を作りますか",
    request: "作りたい資料",
    requestHint: "誰に、何を伝える資料ですか",
    starts: "作成例",
    startSlides: "商談用の提案書をスライドで",
    startPaper: "社内用の提案書を文書で",
    startPdf: "送付用の提案書をPDFで",
    ask: "カゼノ食材さんに、FAX受注をWebに切り替える提案書を作ってください。商談は1月14日です。",
    fileKind: "ファイルの種類",
    slides: "スライド",
    paper: "文書",
    pdf: "PDF",
    progress: "進み具合",
    stepDirection: "方向",
    stepOutline: "構成",
    stepPages: "ページ",
    startAgain: "新しく作る",
    conversation: "会話",
    pages: "ページ",
    reading: "依頼内容を確認しています",
    askBack:
      "カゼノ食材さんとの打ち合わせメモをもとに、提案書を作ります。先に3つだけ教えてください。",
    directionTitle: "方向を決める",
    reader: "誰が読みますか",
    board: "経営層",
    boardNote: "効果と費用を中心に",
    staff: "受注担当者",
    staffNote: "毎日の作業を中心に",
    systems: "情報システム",
    systemsNote: "連携のしかたを中心に",
    goal: "読んだ人に何をしてほしいですか",
    decide: "導入を決める",
    decideNote: "1月中の決定をお願い",
    trial: "まず試す",
    trialNote: "5社での試行を提案",
    weigh: "比較検討する",
    weighNote: "判断材料をそろえる",
    length: "長さはどうしますか",
    full: "6ページ",
    fullNote: "比較表まで入れる",
    short: "4ページ",
    shortNote: "提案と効果に絞る",
    toOutline: "構成へ進む",
    answerFirst:
      "まず3つの質問にお答えください。細かい修正は、ページができてから承ります。",
    planning: "構成を考えています",
    outlineSaid: "この流れでいかがでしょうか。順番も見出しも変えられます。",
    outlineTitle: "構成",
    move: (title: string) => `「${title}」を移動`,
    rename: (title: string) => `「${title}」の見出しを変更`,
    remove: (title: string) => `「${title}」を削除`,
    heading: "見出し",
    addPage: "ページを追加",
    makeIt: "この構成で作る",
    outlineHere:
      "構成は一覧でそのまま変えられます。文章の修正は、ページができてから承ります。",
    lineCover: "宛先と日付、いちばん伝えたいこと",
    lineSituation: "注文の件数、入力時間、ミスの数",
    lineSolution: "注文画面、自動登録、FAXの読み取り",
    lineCompare: "現状、一部、全面の3案を表で比較",
    lineEffect: "4月から9月までの入力時間をグラフで",
    lineSchedule: "4か月の進め方",
    making: "ページを作っています",
    makingPage: (page: number) => `${page}ページ目を作っています`,
    writeHere: "ここに本文を入力",
    onlyHeading: (title: string) =>
      `「${title}」は見出しだけ入れました。本文は直接入力できます。`,
    finished:
      "できあがりました。直したいところを押して、そのまま伝えてください。",
    mending: "修正しています",
    stopped: "停止しました",
    goOn: "続きを作る",
    again: "もう一度試す",
    tell: "全体への要望",
    tellHint: "全体について伝える",
    placePage: (page: number) => `${page}ページ目`,
    placeTitle: (page: number) => `${page}ページ目の見出し`,
    placeText: (page: number) => `${page}ページ目の文章`,
    placeFigures: (page: number) => `${page}ページ目の数字`,
    placeList: (page: number) => `${page}ページ目の項目`,
    placeTable: (page: number) => `${page}ページ目の表`,
    placeChart: (page: number) => `${page}ページ目のグラフ`,
    tellPage: (page: number) => `${page}ページ目について伝える`,
    goToPage: (page: number) => `${page}ページ目へ`,
    change: "直してほしいこと",
    changeHint: "どう直しますか",
    offers: "修正の候補",
    writeByHand: "文字を書き換える",
    words: "文字",
    offerCost: "費用の行も入れて",
    offerThree: "要点を3つに",
    offerShorter: "もっと短く",
    offerLine: "折れ線にして",
    offerBars: "棒グラフにして",
    offerRemove: "ここを削除",
    wordsCost: "費用|コスト|金額|価格|料金",
    wordsThree: "[3３三](つ|点)|要点|文字が多",
    wordsShorter: "短く|短め|簡潔|コンパクト",
    wordsLine: "折れ線",
    wordsBars: "棒グラフ|棒に",
    wordsRemove: "削除|消し|なくし|外し|不要",
    saidCost: "表の最後に費用の行を追加しました。",
    saidThree: "要点を3つに絞り、前置きの文は外しました。",
    saidShorter: "意味を変えずに、文を短くしました。",
    saidLine: "グラフを折れ線に変えました。数字はそのままです。",
    saidBars: "グラフを棒グラフに変えました。数字はそのままです。",
    saidRemove: "この部分を外しました。",
    fiveToThree: "項目を5つから3つに",
    toLine: "棒グラフから折れ線に",
    toBars: "折れ線から棒グラフに",
    canDo: "すぐに直せるのは、次の内容です。",
    byHandOnly: "文字は、押して直接書き換えられます。",
    manyPlaces: (count: number) => `${count}か所の修正`,
    taken: "反映しました",
    left: "元のままにしました",
    leaveAll: "すべて元のまま",
    sides: "変更前と変更後",
    before: "変更前",
    after: "変更後",
    history: "履歴",
    versions: "これまでの版",
    firstVersion: "最初の版",
    byHand: "手入力の修正",
    returned: (name: string) => `「${name}」に戻した版`,
    pageCount: (pages: number) => `${pages}ページ`,
    extent: (pages: number, places: number) => `${pages}ページ、${places}か所`,
    download: (kind: string) => `${kind}をダウンロード`,
    file: "proposal-ja",
    docTitle: "FAX受注をWebに切り替えるご提案",
    docLead: "受注の入力を減らし、月135時間を取り戻します",
    docLeadStaff: "朝の入力をなくし、確認するだけの受注に変えます",
    docLeadSystems: "今の基幹システムのまま、受注データを自動で登録します",
    docTo: "カゼノ食材株式会社 御中",
    docFrom: "ツムギ業務設計株式会社",
    docDate: "2027年1月14日",
    situation: "受注の入力だけで、毎月180時間かかっています",
    figures: [
      { value: "1,800", unit: "件", label: "1か月に届くFAX注文" },
      { value: "180", unit: "時間", label: "読み取りと入力の時間" },
      { value: "36", unit: "件", label: "入力ミスによる再出荷" },
    ],
    why: "注文は朝7時から9時に集中し、4名が1件ずつ基幹システムに入力しています。1件あたり約6分。年末と年度末は残業で補っています。",
    whyShort: "朝に集中する注文を、4名が1件約6分かけて入力しています。",
    solution: "取引先の注文が、そのまま基幹システムに届きます",
    intro:
      "取引先ごとの注文画面を用意し、届いた注文を自動で登録します。FAXを続けたい取引先には読み取り機能で対応します。",
    introShort: "取引先ごとの注文画面から自動で登録します。FAXも残せます。",
    points: [
      { head: "いつもの商品と前回の数量が並ぶ画面で、1分で注文できます" },
      { head: "商品コードと単価を照合し、10分おきに登録します" },
      { head: "FAXの文字を読み取り、担当者が画面で確認します" },
      { head: "欠品や桁違いの数量は、登録前にお知らせします" },
      { head: "取引先への案内と、最初の1か月の問い合わせは当社が担当します" },
    ],
    pointsShort: [
      { head: "取引先は1分で注文" },
      { head: "照合して10分おきに登録" },
      { head: "FAXは読み取って画面で確認" },
      { head: "欠品と桁違いは登録前に通知" },
      { head: "案内と問い合わせは当社が担当" },
    ],
    three: [
      {
        head: "1分で注文",
        body: "いつもの商品と前回の数量が並び、スマートフォンからも送れます。",
      },
      {
        head: "入力せずに登録",
        body: "商品コードと単価を照合し、10分おきに登録します。",
      },
      {
        head: "FAXも残せる",
        body: "届いたFAXは読み取り、担当者が画面で確認します。",
      },
    ],
    compare: "全面の切り替えが、最も早く効果につながります",
    table: [
      ["", "現状のまま", "上位20社だけ", "全面切り替え"],
      ["入力時間", "月180時間", "月105時間", "月45時間"],
      ["入力ミス", "月36件", "月20件", "月5件以下"],
      ["取引先の手間", "変わらない", "20社に案内", "段階的に案内"],
      ["開始時期", "すぐ", "3月", "4月"],
    ],
    costRow: ["費用", "0円", "60万円＋月5万円", "120万円＋月8万円"],
    effect: "半年で、入力時間は4分の1になります",
    chartName: "1か月の入力時間",
    chartUnit: "時間",
    months: ["現在", "4月", "5月", "6月", "7月", "8月", "9月"],
    saved: [{ value: "135", unit: "時間", label: "9月時点の毎月の削減" }],
    note: "空いた時間は、欠品時の代替品の提案や、注文が減った取引先への連絡に使えます。",
    noteShort: "空いた時間を、取引先への提案に使えます。",
    schedule: "1月中のご決定で、4月から始められます",
    scheduleTrial: "まずは5社で、2週間お試しください",
    scheduleWeigh: "ご検討に必要な資料は、1月中にそろえます",
    steps: [
      {
        mark: "1月",
        head: "範囲を決める",
        body: "対象の取引先を一緒に選びます",
      },
      { mark: "2月", head: "つなぎ込み", body: "基幹システムと連携します" },
      { mark: "3月", head: "5社で試す", body: "2週間、実際の注文で確認します" },
      { mark: "4月", head: "全面で開始", body: "3か月かけて切り替えます" },
    ],
    view: "会話とページ",
    newPage: "新しいページ",
  },
  zh: {
    exampleWhole: "从提出需求到下载",
    exampleReviewing: "查看修改建议",
    newDocument: "新文档",
    startTitle: "想做一份什么文档？",
    request: "想做的文档",
    requestHint: "给谁看，想说明什么？",
    starts: "快速开始",
    startSlides: "用于洽谈的方案演示",
    startPaper: "内部讨论用的方案文档",
    startPdf: "发给客户的 PDF 方案",
    ask: "请给禾槿食材做一份方案，把电话和传真订货改成线上下单。1月14日洽谈时要用。",
    fileKind: "文件类型",
    slides: "演示",
    paper: "文档",
    pdf: "PDF",
    progress: "进度",
    stepDirection: "方向",
    stepOutline: "大纲",
    stepPages: "页面",
    startAgain: "新建文档",
    conversation: "对话",
    pages: "页面",
    reading: "正在理解需求",
    askBack: "我会根据与禾槿食材的会议记录来做这份方案。先确认三件事。",
    directionTitle: "确定方向",
    reader: "谁来看？",
    board: "管理层",
    boardNote: "侧重效果和费用",
    staff: "订单专员",
    staffNote: "侧重日常工作",
    systems: "信息部门",
    systemsNote: "侧重系统对接",
    goal: "希望对方看完做什么？",
    decide: "决定采用",
    decideNote: "请对方1月内决定",
    trial: "先试用",
    trialNote: "建议5家客户试行",
    weigh: "比较方案",
    weighNote: "提供决策依据",
    length: "篇幅多长？",
    full: "6页",
    fullNote: "包含对比表",
    short: "4页",
    shortNote: "只讲方案和效果",
    toOutline: "查看大纲",
    answerFirst: "请先回答这三个问题。细节可以等页面做好后再改。",
    planning: "正在构思大纲",
    outlineSaid: "这样安排可以吗？顺序和标题都能调整。",
    outlineTitle: "大纲",
    move: (title: string) => `移动“${title}”`,
    rename: (title: string) => `修改标题“${title}”`,
    remove: (title: string) => `删除“${title}”`,
    heading: "标题",
    addPage: "添加页面",
    makeIt: "按此大纲制作",
    outlineHere: "大纲可以直接在列表里调整。文字内容等页面做好后再改。",
    lineCover: "客户、日期和最想传达的一句话",
    lineSituation: "订单量、录入时间和差错数",
    lineSolution: "下单页面、自动录入、传真识别",
    lineCompare: "用表格比较三种做法",
    lineEffect: "4月至9月录入时间的变化图",
    lineSchedule: "四个月的推进计划",
    making: "正在制作页面",
    makingPage: (page: number) => `正在制作第${page}页`,
    writeHere: "在此输入正文",
    onlyHeading: (title: string) =>
      `“${title}”目前只有标题，正文可以直接输入。`,
    finished: "做好了。想改哪里，点一下告诉我就行。",
    mending: "正在修改",
    stopped: "已停止",
    goOn: "继续制作",
    again: "重试",
    tell: "对整份文档的要求",
    tellHint: "对整份文档提要求",
    placePage: (page: number) => `第${page}页`,
    placeTitle: (page: number) => `第${page}页的标题`,
    placeText: (page: number) => `第${page}页的文字`,
    placeFigures: (page: number) => `第${page}页的数据`,
    placeList: (page: number) => `第${page}页的要点`,
    placeTable: (page: number) => `第${page}页的表格`,
    placeChart: (page: number) => `第${page}页的图表`,
    tellPage: (page: number) => `对第${page}页提要求`,
    goToPage: (page: number) => `前往第${page}页`,
    change: "修改要求",
    changeHint: "想怎么改？",
    offers: "修改建议",
    writeByHand: "直接改文字",
    words: "文字",
    offerCost: "加上费用一行",
    offerThree: "精简成三点",
    offerShorter: "再短一些",
    offerLine: "改成折线图",
    offerBars: "改成柱状图",
    offerRemove: "删除这部分",
    wordsCost: "费用|成本|价格|金额|报价",
    wordsThree: "[3三](点|条|个)|要点|字太多|文字太多",
    wordsShorter: "短|简洁|精简|压缩",
    wordsLine: "折线",
    wordsBars: "柱状|柱形|条形",
    wordsRemove: "删除|删掉|去掉|不要",
    saidCost: "已在表格末尾加上费用一行。",
    saidThree: "已精简成三点，并去掉了开头的说明。",
    saidShorter: "意思不变，文字已精简。",
    saidLine: "已改成折线图，数据不变。",
    saidBars: "已改成柱状图，数据不变。",
    saidRemove: "已去掉这部分。",
    fiveToThree: "要点从五条减为三条",
    toLine: "柱状图改为折线图",
    toBars: "折线图改为柱状图",
    canDo: "这些修改可以马上完成：",
    byHandOnly: "点一下文字，就可以直接修改。",
    manyPlaces: (count: number) => `共修改${count}处`,
    taken: "已采纳",
    left: "已保留原样",
    leaveAll: "全部保留原样",
    sides: "修改前后",
    before: "修改前",
    after: "修改后",
    history: "历史版本",
    versions: "历史版本",
    firstVersion: "初版",
    byHand: "手动修改",
    returned: (name: string) => `恢复到“${name}”`,
    pageCount: (pages: number) => `${pages}页`,
    extent: (pages: number, places: number) => `${pages}页，${places}处`,
    download: (kind: string) => `下载 ${kind}`,
    file: "proposal-zh",
    docTitle: "从电话传真订货到线上下单",
    docLead: "减少订单录入，每月省下135小时",
    docLeadStaff: "早上不再录单，只需核对",
    docLeadSystems: "沿用现有业务系统，订单自动录入",
    docTo: "致：禾槿食材有限公司",
    docFrom: "木桥流程设计有限公司",
    docDate: "2027年1月14日",
    situation: "仅录入订单，每月就要180小时",
    figures: [
      { value: "1,800", unit: "单", label: "每月电话和传真订单" },
      { value: "180", unit: "小时", label: "识别和录入时间" },
      { value: "36", unit: "单", label: "录入差错导致的补发" },
    ],
    why: "订单集中在早上7点到9点，由4名员工逐单录入业务系统，每单约6分钟。年底和旺季只能靠加班完成。",
    whyShort: "订单集中在早上，4名员工逐单录入，每单约6分钟。",
    solution: "客户下单后，订单直接进入业务系统",
    intro:
      "为每家客户准备专属下单页面，收到的订单自动录入。仍想用传真的客户，可以通过识别功能处理。",
    introShort: "客户在专属页面下单，订单自动录入，也可以继续用传真。",
    points: [
      { head: "页面列出常购商品和上次数量，1分钟即可下单" },
      { head: "核对商品编码和单价后，每10分钟录入一次" },
      { head: "自动识别传真内容，由专员在屏幕上核对" },
      { head: "缺货或数量异常时，录入前先提醒" },
      { head: "客户通知和首月咨询都由我们负责" },
    ],
    pointsShort: [
      { head: "客户1分钟下单" },
      { head: "核对后每10分钟录入" },
      { head: "传真识别后人工核对" },
      { head: "缺货和异常提前提醒" },
      { head: "通知和咨询由我们负责" },
    ],
    three: [
      { head: "1分钟下单", body: "常购商品和上次数量都已列好，手机也能下单。" },
      { head: "无需录入", body: "核对商品编码和单价后，每10分钟自动录入。" },
      { head: "保留传真", body: "传真内容自动识别，由专员在屏幕上核对。" },
    ],
    compare: "全面切换见效最快",
    table: [
      ["", "维持现状", "仅前20家", "全面切换"],
      ["录入时间", "每月180小时", "每月105小时", "每月45小时"],
      ["录入差错", "每月36单", "每月20单", "每月不超过5单"],
      ["客户配合", "无变化", "通知20家", "分批通知"],
      ["开始时间", "随时", "3月", "4月"],
    ],
    costRow: ["费用", "¥0", "¥30,000＋每月¥2,500", "¥60,000＋每月¥4,000"],
    effect: "半年后，录入时间降至四分之一",
    chartName: "每月录入时间",
    chartUnit: "小时",
    months: ["现在", "4月", "5月", "6月", "7月", "8月", "9月"],
    saved: [{ value: "135", unit: "小时", label: "到9月每月节省的时间" }],
    note: "省下的时间可以用来推荐缺货替代品，或联系订货减少的客户。",
    noteShort: "省下的时间可以用来服务客户。",
    schedule: "1月内决定，4月即可启用",
    scheduleTrial: "先请5家客户试用两周",
    scheduleWeigh: "1月内备齐所需的决策资料",
    steps: [
      { mark: "1月", head: "确定范围", body: "一起选定首批客户" },
      { mark: "2月", head: "系统对接", body: "连接现有业务系统" },
      { mark: "3月", head: "5家试用", body: "用真实订单验证两周" },
      { mark: "4月", head: "全面启用", body: "三个月内分批切换" },
    ],
    view: "对话与页面",
    newPage: "新页面",
  },
  en: {
    exampleWhole: "From request to download",
    exampleReviewing: "Reviewing a proposed change",
    newDocument: "New document",
    startTitle: "What would you like to make?",
    request: "The document you need",
    requestHint: "Who is it for, and what should it say?",
    starts: "Ideas to start from",
    startSlides: "Slides for a client pitch",
    startPaper: "A proposal to share internally",
    startPdf: "A PDF proposal to send",
    ask: "Make a proposal for Larkfield Foods to move phone and fax orders online. We meet on January 14.",
    fileKind: "File type",
    slides: "Slides",
    paper: "Document",
    pdf: "PDF",
    progress: "Progress",
    stepDirection: "Direction",
    stepOutline: "Outline",
    stepPages: "Pages",
    startAgain: "New document",
    conversation: "Chat",
    pages: "Pages",
    reading: "Reading your request",
    askBack:
      "I’ll build the proposal from your meeting notes with Larkfield Foods. Three quick questions first.",
    directionTitle: "Set the direction",
    reader: "Who will read it?",
    board: "Leadership",
    boardNote: "Results and cost first",
    staff: "Order desk",
    staffNote: "Daily work first",
    systems: "IT team",
    systemsNote: "Integration first",
    goal: "What should they do next?",
    decide: "Say yes",
    decideNote: "Ask for a decision in January",
    trial: "Try it out",
    trialNote: "Suggest a pilot with 5 customers",
    weigh: "Compare options",
    weighNote: "Give them the facts",
    length: "How long should it be?",
    full: "6 pages",
    fullNote: "Includes a comparison",
    short: "4 pages",
    shortNote: "Just the plan and results",
    toOutline: "Continue to outline",
    answerFirst:
      "Please answer the three questions first. We can fine-tune once the pages are ready.",
    planning: "Planning the outline",
    outlineSaid:
      "Does this flow work for you? You can change the order and the headings.",
    outlineTitle: "Outline",
    move: (title: string) => `Move “${title}”`,
    rename: (title: string) => `Edit heading “${title}”`,
    remove: (title: string) => `Delete “${title}”`,
    heading: "Heading",
    addPage: "Add page",
    makeIt: "Create pages",
    outlineHere:
      "You can edit the outline right in the list. We’ll work on the wording once the pages are ready.",
    lineCover: "Client, date, and the main message",
    lineSituation: "Orders, hours, and errors",
    lineSolution: "Order page, automatic entry, fax reading",
    lineCompare: "Three options side by side",
    lineEffect: "Entry time from April to September",
    lineSchedule: "A four-month plan",
    making: "Creating pages",
    makingPage: (page: number) => `Creating page ${page}`,
    writeHere: "Write your text here",
    onlyHeading: (title: string) =>
      `“${title}” only has a heading so far. You can type the text right on the page.`,
    finished:
      "It’s ready. Click anything you’d like to change and tell me how.",
    mending: "Making the change",
    stopped: "Stopped",
    goOn: "Keep going",
    again: "Try again",
    tell: "Changes to the whole document",
    tellHint: "Ask for a change",
    placePage: (page: number) => `Page ${page}`,
    placeTitle: (page: number) => `Heading on page ${page}`,
    placeText: (page: number) => `Text on page ${page}`,
    placeFigures: (page: number) => `Figures on page ${page}`,
    placeList: (page: number) => `Points on page ${page}`,
    placeTable: (page: number) => `Table on page ${page}`,
    placeChart: (page: number) => `Chart on page ${page}`,
    tellPage: (page: number) => `Comment on page ${page}`,
    goToPage: (page: number) => `Go to page ${page}`,
    change: "What to change",
    changeHint: "What should change?",
    offers: "Suggested changes",
    writeByHand: "Edit the text",
    words: "Text",
    offerCost: "Add a cost row",
    offerThree: "Cut to three points",
    offerShorter: "Make it shorter",
    offerLine: "Use a line chart",
    offerBars: "Use a bar chart",
    offerRemove: "Remove this",
    wordsCost: "cost|price|pricing|budget|fee",
    wordsThree: "three|\\b3\\b.*point|too much text|too wordy",
    wordsShorter: "short|brief|concise|trim|tighten",
    wordsLine: "\\bline (chart|graph)|as a line",
    wordsBars: "\\bbars?\\b|column chart",
    wordsRemove: "remove|delete|drop this|take .* out",
    saidCost: "I added a cost row at the bottom of the table.",
    saidThree: "I cut it to three points and removed the introduction.",
    saidShorter: "I shortened the text and kept the meaning.",
    saidLine: "It’s a line chart now. The numbers are the same.",
    saidBars: "It’s a bar chart now. The numbers are the same.",
    saidRemove: "I took this part out.",
    fiveToThree: "Five points become three",
    toLine: "Bar chart becomes a line chart",
    toBars: "Line chart becomes a bar chart",
    canDo: "Here’s what I can change right away:",
    byHandOnly: "You can click any text and edit it yourself.",
    manyPlaces: (count: number) => `${count} changes`,
    taken: "Change accepted",
    left: "Kept as it was",
    leaveAll: "Keep all as is",
    sides: "Before and after",
    before: "Before",
    after: "After",
    history: "History",
    versions: "Versions",
    firstVersion: "First version",
    byHand: "Edited by hand",
    returned: (name: string) => `Restored “${name}”`,
    pageCount: (pages: number) => `${pages} pages`,
    extent: (pages: number, places: number) =>
      `Pages: ${pages}, changes: ${places}`,
    download: (kind: string) => `Download ${kind}`,
    file: "proposal-en",
    docTitle: "Moving phone and fax orders online",
    docLead: "Less typing, and 135 hours back every month",
    docLeadStaff: "No more morning data entry, just a quick check",
    docLeadSystems: "Orders flow straight into the system you already use",
    docTo: "For Larkfield Foods",
    docFrom: "Tidewell Process Design",
    docDate: "January 14, 2027",
    situation: "Typing in orders takes 180 hours a month",
    figures: [
      { value: "1,800", unit: "orders", label: "By phone and fax each month" },
      { value: "180", unit: "hours", label: "Spent reading and typing" },
      { value: "36", unit: "orders", label: "Reshipped after typing errors" },
    ],
    why: "Orders pile up between 7 and 9 in the morning. Four people type them in one at a time, about six minutes each, and busy seasons mean overtime.",
    whyShort: "Four people type in the morning orders, about six minutes each.",
    solution: "Customer orders go straight into your system",
    intro:
      "Each customer gets an order page, and orders are entered automatically. Anyone who prefers fax can keep it, because faxes are read for you.",
    introShort: "Customers order online or by fax, and entry is automatic.",
    points: [
      {
        head: "Usual items and last quantities are listed, so ordering takes a minute",
      },
      {
        head: "Item codes and prices are checked, then entered every 10 minutes",
      },
      {
        head: "Faxes are read automatically and checked on screen by your team",
      },
      { head: "Shortages and unusual quantities are flagged before entry" },
      {
        head: "We notify your customers and answer their questions for a month",
      },
    ],
    pointsShort: [
      { head: "Ordering takes a minute" },
      { head: "Checked and entered every 10 minutes" },
      { head: "Faxes read, then checked on screen" },
      { head: "Shortages flagged before entry" },
      { head: "We handle customer questions" },
    ],
    three: [
      {
        head: "Order in a minute",
        body: "Usual items and last quantities are ready, even on a phone.",
      },
      {
        head: "No more typing",
        body: "Codes and prices are checked and entered every 10 minutes.",
      },
      {
        head: "Fax still works",
        body: "Faxes are read automatically and checked on screen.",
      },
    ],
    compare: "Switching everyone pays off fastest",
    table: [
      ["", "As it is", "Top 20 only", "Everyone"],
      ["Entry time", "180 h a month", "105 h a month", "45 h a month"],
      ["Errors", "36 a month", "20 a month", "5 or fewer"],
      ["Customer effort", "None", "Notify 20", "Notify in stages"],
      ["Start", "Now", "March", "April"],
    ],
    costRow: ["Cost", "$0", "$6,000 + $500/mo", "$12,000 + $800/mo"],
    effect: "Entry time drops to a quarter in six months",
    chartName: "Entry time per month",
    chartUnit: "hours",
    months: ["Now", "Apr", "May", "Jun", "Jul", "Aug", "Sep"],
    saved: [
      { value: "135", unit: "hours", label: "Saved each month by September" },
    ],
    note: "Your team can use that time to suggest substitutes and call customers whose orders have slowed.",
    noteShort: "That time can go back to your customers.",
    schedule: "Decide in January and start in April",
    scheduleTrial: "Start with five customers for two weeks",
    scheduleWeigh: "Everything you need to decide, by the end of January",
    steps: [
      {
        mark: "Jan",
        head: "Set the scope",
        body: "We pick the first customers together",
      },
      { mark: "Feb", head: "Connect", body: "We link your current system" },
      {
        mark: "Mar",
        head: "Pilot with five",
        body: "Two weeks of real orders",
      },
      {
        mark: "Apr",
        head: "Go live",
        body: "Everyone moves over in three months",
      },
    ],
    view: "Chat and pages",
    newPage: "New page",
  },
});

interface Item {
  readonly head: string;
  readonly body?: string;
  readonly mark?: string;
}

interface Figure {
  readonly value: string;
  readonly unit: string;
  readonly label: string;
}

type Block = { readonly id: string } & (
  | { readonly kind: "text"; readonly text: string }
  | { readonly kind: "figures"; readonly items: readonly Figure[] }
  | {
      readonly kind: "list";
      readonly look: "points" | "columns";
      readonly items: readonly Item[];
    }
  | { readonly kind: "table"; readonly rows: readonly (readonly string[])[] }
  | {
      readonly kind: "chart";
      readonly look: "bars" | "line";
      readonly name: string;
      readonly unit: string;
      readonly labels: readonly string[];
      readonly values: readonly number[];
    }
);

interface Sheet {
  readonly id: string;
  readonly title: string;
  readonly blocks: readonly Block[];
}

type Kind = "pptx" | "docx" | "pdf";

interface OutlineItem {
  readonly id: string;
  readonly title: string;
  readonly line: string;
}

// The whole page, or one block of it; the heading counts as the block "title".
interface Place {
  readonly page: string;
  readonly block?: string;
}

interface Change {
  readonly id: string;
  readonly page: string;
  readonly blocks: readonly string[];
  readonly label: string;
  // What is read in the conversation: the words before and after, or a line about them.
  readonly words: { readonly before: string; readonly after: string } | string;
  readonly apply: (pages: readonly Sheet[]) => readonly Sheet[];
}

interface Remark {
  readonly text: string;
  readonly place?: Place | undefined;
}

type Entry = { readonly id: string } & (
  | {
      readonly kind: "user";
      readonly text: string;
      readonly place?: string | undefined;
    }
  | {
      readonly kind: "agent";
      readonly text: string;
      readonly offers?: readonly string[];
    }
  | {
      readonly kind: "changes";
      readonly remark: string;
      readonly changes: readonly Change[];
      readonly state: "open" | "taken" | "left";
    }
  | { readonly kind: "stopped" }
);

interface Version {
  readonly id: string;
  readonly name: string;
  readonly at: number;
  readonly byAgent: boolean;
  readonly extent: string;
  readonly pages: readonly Sheet[];
}

type Task = "read" | "plan" | "make" | "mend";

interface Work {
  readonly stage: "start" | "direction" | "outline" | "making" | "done";
  readonly kind: Kind;
  readonly entries: readonly Entry[];
  readonly asked: boolean;
  readonly direction: Readonly<Record<string, string>>;
  readonly outline: readonly OutlineItem[];
  readonly drawing?: string | undefined;
  readonly pages: readonly Sheet[];
  readonly waiting: readonly Remark[];
  readonly versions: readonly Version[];
  readonly shown?: string | undefined;
  readonly busy?: Task | undefined;
  readonly unfinished?: Task | undefined;
}

const emptyWork: Work = {
  stage: "start",
  kind: "pptx",
  entries: [],
  asked: false,
  direction: { reader: "board", goal: "decide", length: "full" },
  outline: [],
  pages: [],
  waiting: [],
  versions: [],
};

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = window.setTimeout(resolve, ms);
    signal.addEventListener("abort", () => {
      window.clearTimeout(timer);
      reject(new Error("stopped"));
    });
  });

const replaced = (
  pages: readonly Sheet[],
  id: string,
  change: (page: Sheet) => Sheet,
) => pages.map((page) => (page.id === id ? change(page) : page));

const withBlock = (
  page: Sheet,
  id: string,
  next: Block | undefined,
): Sheet => ({
  ...page,
  blocks: page.blocks.flatMap((block) =>
    block.id !== id ? [block] : next === undefined ? [] : [next],
  ),
});

const openChanges = (entries: readonly Entry[]) =>
  entries.flatMap((entry) =>
    entry.kind === "changes" && entry.state === "open" ? entry.changes : [],
  );

const proposedOf = ({ pages, entries }: Work) =>
  openChanges(entries).reduce((now, change) => change.apply(now), pages);

// Writes a text that was changed by hand to its place, such as "rows.2.1".
function withText(page: Sheet, id: string, field: string, text: string): Sheet {
  if (id === "title") return { ...page, title: text };
  const write = (value: unknown, path: readonly string[]): unknown => {
    const [key, ...rest] = path;
    if (key === undefined) {
      if (typeof value !== "number") return text;
      const figure = Number(text.normalize("NFKC"));
      return Number.isFinite(figure) && figure >= 0 ? figure : value;
    }
    if (Array.isArray(value))
      return value.map((each: unknown, index) =>
        String(index) === key ? write(each, rest) : each,
      );
    const record = value as Readonly<Record<string, unknown>>;
    return { ...record, [key]: write(record[key], rest) };
  };
  return {
    ...page,
    blocks: page.blocks.map((block) =>
      block.id === id ? (write(block, field.split(".")) as Block) : block,
    ),
  };
}

const wordsOf = (block: Block): string => {
  switch (block.kind) {
    case "text":
      return block.text;
    case "figures":
      return block.items
        .map(({ label, value, unit }) => `${label} ${value} ${unit}`)
        .join("\n");
    case "list":
      return block.items.map(({ head }) => head).join("\n");
    case "table":
      return block.rows.map(([name]) => name).join("\n");
    case "chart":
      return block.name;
  }
};

export function useProposal(): readonly Sheet[] {
  const t = useTexts(texts);
  return [
    {
      id: "cover",
      title: t.docTitle,
      blocks: [
        { id: "lead", kind: "text", text: t.docLead },
        { id: "to", kind: "text", text: t.docTo },
        { id: "from", kind: "text", text: t.docFrom },
        { id: "date", kind: "text", text: t.docDate },
      ],
    },
    {
      id: "situation",
      title: t.situation,
      blocks: [
        { id: "figures", kind: "figures", items: t.figures },
        { id: "why", kind: "text", text: t.why },
      ],
    },
    {
      id: "solution",
      title: t.solution,
      blocks: [
        { id: "intro", kind: "text", text: t.intro },
        { id: "points", kind: "list", look: "points", items: t.points },
      ],
    },
    {
      id: "compare",
      title: t.compare,
      blocks: [{ id: "table", kind: "table", rows: t.table }],
    },
    {
      id: "effect",
      title: t.effect,
      blocks: [
        {
          id: "chart",
          kind: "chart",
          look: "bars",
          name: t.chartName,
          unit: t.chartUnit,
          labels: t.months,
          values: [180, 150, 118, 90, 68, 52, 45],
        },
        { id: "saved", kind: "figures", items: t.saved },
        { id: "note", kind: "text", text: t.note },
      ],
    },
    {
      id: "schedule",
      title: t.schedule,
      blocks: [{ id: "steps", kind: "list", look: "columns", items: t.steps }],
    },
  ];
}

// Stands in for the agent: what it proposes, by the words of a remark and the place it hangs on.
function useAgent() {
  const t = useTexts(texts);
  const proposal = useProposal();

  const nameOf = (pages: readonly Sheet[], { page, block }: Place) => {
    const at = pages.findIndex(({ id }) => id === page);
    const number = at + 1;
    if (block === undefined) return t.placePage(number);
    const found = pages[at]?.blocks.find(({ id }) => id === block);
    switch (found?.kind) {
      case "text":
        return t.placeText(number);
      case "figures":
        return t.placeFigures(number);
      case "list":
        return t.placeList(number);
      case "table":
        return t.placeTable(number);
      case "chart":
        return t.placeChart(number);
      default:
        return t.placeTitle(number);
    }
  };

  const shorterOf = (block: Block): Block | undefined => {
    const pairs = [
      [t.why, t.whyShort],
      [t.intro, t.introShort],
      [t.note, t.noteShort],
    ] as const;
    if (block.kind === "text") {
      const [, text] = pairs.find(([long]) => long === block.text) ?? [];
      return text === undefined ? undefined : { ...block, text };
    }
    if (block.kind !== "list") return undefined;
    const items = block.items.map((item) => {
      const at = t.points.findIndex(({ head }) => head === item.head);
      return t.pointsShort[at] ?? item;
    });
    return items.every((item, index) => item === block.items[index])
      ? undefined
      : { ...block, items };
  };

  const answersTo = (pages: readonly Sheet[], place?: Place) => {
    const places = pages.flatMap((page) =>
      page.blocks.map((block) => ({ page, block })),
    );
    const inPlace = places.filter(
      ({ page, block }) =>
        place === undefined ||
        (place.page === page.id &&
          (place.block === undefined || place.block === block.id)),
    );
    const change = (
      page: Sheet,
      block: Block,
      next: Block | undefined,
      words: Change["words"],
      also?: string,
    ): Change => ({
      id: crypto.randomUUID(),
      page: page.id,
      blocks: also === undefined ? [block.id] : [block.id, also],
      label: nameOf(pages, { page: page.id, block: block.id }),
      words,
      apply: (now) =>
        replaced(now, page.id, (one) =>
          withBlock(
            also === undefined ? one : withBlock(one, also, undefined),
            block.id,
            next,
          ),
        ),
    });
    const answers: {
      readonly offer: string;
      readonly words: string;
      readonly said: string;
      readonly changes: readonly Change[];
    }[] = [];
    for (const { page, block } of inPlace) {
      if (
        block.kind === "table" &&
        block.rows[0]?.length === t.costRow.length &&
        !block.rows.some(([name]) => name === t.costRow[0])
      )
        answers.push({
          offer: t.offerCost,
          words: t.wordsCost,
          said: t.saidCost,
          changes: [
            change(
              page,
              block,
              { ...block, rows: [...block.rows, t.costRow] },
              { before: "", after: t.costRow.join("\n") },
            ),
          ],
        });
      if (block.kind === "list" && block.items.length > t.three.length + 1)
        answers.push({
          offer: t.offerThree,
          words: t.wordsThree,
          said: t.saidThree,
          changes: [
            change(
              page,
              block,
              { ...block, look: "columns", items: t.three },
              t.fiveToThree,
              "intro",
            ),
          ],
        });
      if (block.kind === "chart") {
        const isLine = block.look === "line";
        answers.push({
          offer: isLine ? t.offerBars : t.offerLine,
          words: isLine ? t.wordsBars : t.wordsLine,
          said: isLine ? t.saidBars : t.saidLine,
          changes: [
            change(
              page,
              block,
              { ...block, look: isLine ? "bars" : "line" },
              isLine ? t.toBars : t.toLine,
            ),
          ],
        });
      }
    }
    const shorter = inPlace.flatMap(({ page, block }) => {
      const next = shorterOf(block);
      return next === undefined
        ? []
        : [
            change(page, block, next, {
              before: wordsOf(block),
              after: wordsOf(next),
            }),
          ];
    });
    if (shorter.length > 0)
      answers.push({
        offer: t.offerShorter,
        words: t.wordsShorter,
        said: t.saidShorter,
        changes: shorter,
      });
    const [only] = inPlace;
    if (place?.block !== undefined && only !== undefined)
      answers.push({
        offer: t.offerRemove,
        words: t.wordsRemove,
        said: t.saidRemove,
        changes: [
          change(only.page, only.block, undefined, {
            before: wordsOf(only.block),
            after: "",
          }),
        ],
      });
    return answers;
  };

  const outlineFor = (direction: Work["direction"]): readonly OutlineItem[] => {
    const lines: Readonly<Record<string, string>> = {
      cover: t.lineCover,
      situation: t.lineSituation,
      solution: t.lineSolution,
      compare: t.lineCompare,
      effect: t.lineEffect,
      schedule: t.lineSchedule,
    };
    return proposal
      .filter(
        ({ id }) =>
          direction["length"] === "full" ||
          !["situation", "compare"].includes(id),
      )
      .map(({ id, title }) => ({
        id,
        title:
          id !== "schedule"
            ? title
            : direction["goal"] === "trial"
              ? t.scheduleTrial
              : direction["goal"] === "weigh"
                ? t.scheduleWeigh
                : title,
        line: lines[id] ?? "",
      }));
  };

  const pageFor = ({ id, title }: OutlineItem, reader: string): Sheet => {
    const page = proposal.find((each) => each.id === id);
    if (page === undefined)
      return {
        id,
        title,
        blocks: [{ id: "text", kind: "text", text: t.writeHere }],
      };
    const lead =
      reader === "staff"
        ? t.docLeadStaff
        : reader === "systems"
          ? t.docLeadSystems
          : t.docLead;
    const written = { ...page, title };
    return id === "cover"
      ? withBlock(written, "lead", { id: "lead", kind: "text", text: lead })
      : written;
  };

  const extentOf = (before: readonly Sheet[], after: readonly Sheet[]) => {
    const isSame = (a: unknown, b: unknown) =>
      JSON.stringify(a) === JSON.stringify(b);
    const changed = after.flatMap((page) => {
      const old = before.find(({ id }) => id === page.id);
      const ids = new Set(
        [...page.blocks, ...(old?.blocks ?? [])].map(({ id }) => id),
      );
      const places = [...ids].filter(
        (id) =>
          !isSame(
            page.blocks.find((block) => block.id === id),
            old?.blocks.find((block) => block.id === id),
          ),
      ).length;
      const count = places + Number(page.title !== old?.title);
      return count === 0 ? [] : [count];
    });
    return t.extent(
      changed.length,
      changed.reduce((sum, count) => sum + count, 0),
    );
  };

  // A remark nobody can hang on its place is looked for in the whole document.
  const mend = (pages: readonly Sheet[], { text, place }: Remark) => {
    const said = text.normalize("NFKC");
    const answer = [...answersTo(pages, place), ...answersTo(pages)].find(
      ({ offer, words }) => offer === text || new RegExp(words, "i").test(said),
    );
    if (answer !== undefined) return answer;
    const near = answersTo(pages, place);
    const offers = (near.length > 0 ? near : answersTo(pages)).map(
      ({ offer }) => offer,
    );
    return {
      said: offers.length > 0 ? t.canDo : t.byHandOnly,
      offers,
      changes: [],
    };
  };

  const offersFor = (pages: readonly Sheet[], place?: Place) =>
    answersTo(pages, place).map(({ offer }) => offer);

  // A document that is there already, with a proposal still to be decided.
  const opened = (): Work => {
    const outline = outlineFor(emptyWork.direction);
    const pages = outline.map((item) => pageFor(item, "board"));
    const wish = offersFor(pages).at(0) ?? "";
    const { said, changes } = mend(pages, { text: wish });
    return {
      ...emptyWork,
      stage: "done",
      outline,
      pages,
      entries: [
        { id: "finished", kind: "agent", text: t.finished },
        { id: "wish", kind: "user", text: wish },
        { id: "said", kind: "agent", text: said },
        {
          id: "changes",
          kind: "changes",
          remark: wish,
          changes,
          state: "open",
        },
      ],
      versions: [
        {
          id: "first",
          name: t.firstVersion,
          at: Date.now(),
          byAgent: true,
          extent: t.pageCount(pages.length),
          pages,
        },
      ],
    };
  };

  return {
    nameOf,
    outlineFor,
    pageFor,
    extentOf,
    mend,
    offersFor,
    opened,
  };
}

function useStudio(isOpened: boolean) {
  const t = useTexts(texts);
  const agent = useAgent();
  const [work, setWork] = useState(() =>
    isOpened ? agent.opened() : emptyWork,
  );
  const now = useRef(work);
  const running = useRef<AbortController>(undefined);
  useEffect(() => () => running.current?.abort(), []);

  const update = (next: Partial<Work>) => {
    now.current = { ...now.current, ...next };
    setWork(now.current);
  };
  const say = (...entries: readonly DistributedOmit<Entry, "id">[]) =>
    update({
      entries: [
        ...now.current.entries,
        ...entries.map((entry) => ({ ...entry, id: crypto.randomUUID() })),
      ],
    });
  const keep = (name: string, byAgent: boolean) => {
    const { versions, pages } = now.current;
    const [last] = versions;
    const version = {
      id: crypto.randomUUID(),
      name,
      at: Date.now(),
      byAgent,
      extent:
        last === undefined
          ? t.pageCount(pages.length)
          : agent.extentOf(last.pages, pages),
      pages,
    };
    update({ versions: [version, ...versions], shown: undefined });
  };

  const answerWaiting = async (signal: AbortSignal) => {
    for (
      let remark = now.current.waiting[0];
      remark !== undefined;
      remark = now.current.waiting[0]
    ) {
      await wait(900, signal);
      const answer = agent.mend(proposedOf(now.current), remark);
      update({ waiting: now.current.waiting.slice(1) });
      say({
        kind: "agent",
        text: answer.said,
        ...("offers" in answer && { offers: answer.offers }),
      });
      if (answer.changes.length > 0)
        say({
          kind: "changes",
          remark: remark.text,
          changes: answer.changes,
          state: "open",
        });
    }
  };

  const tasks: Readonly<Record<Task, (signal: AbortSignal) => Promise<void>>> =
    {
      read: async (signal) => {
        await wait(800, signal);
        say({ kind: "agent", text: t.askBack });
        update({ asked: true });
      },
      plan: async (signal) => {
        await wait(900, signal);
        update({
          stage: "outline",
          outline: agent.outlineFor(now.current.direction),
        });
        say({ kind: "agent", text: t.outlineSaid });
      },
      make: async (signal) => {
        const { outline, direction } = now.current;
        for (const item of outline) {
          if (now.current.pages.some(({ id }) => id === item.id)) continue;
          update({ drawing: item.id });
          await wait(1100, signal);
          const page = agent.pageFor(item, direction["reader"] ?? "");
          update({ pages: [...now.current.pages, page], drawing: undefined });
          if (page.blocks[0]?.id === "text")
            say({ kind: "agent", text: t.onlyHeading(item.title) });
          await answerWaiting(signal);
          await wait(250, signal);
        }
        update({ stage: "done" });
        keep(t.firstVersion, true);
        say({ kind: "agent", text: t.finished });
      },
      mend: answerWaiting,
    };

  const run = async (task: Task) => {
    running.current?.abort();
    const own = new AbortController();
    running.current = own;
    update({ busy: task, unfinished: undefined });
    try {
      await tasks[task](own.signal);
      update({ busy: undefined });
    } catch (error) {
      if (!own.signal.aborted) throw error;
    }
  };

  const settle = (id: string, isTaken: boolean) => {
    const entry = now.current.entries.find((each) => each.id === id);
    if (entry?.kind !== "changes" || entry.state !== "open") return;
    update({
      entries: now.current.entries.map((each) =>
        each === entry ? { ...entry, state: isTaken ? "taken" : "left" } : each,
      ),
      ...(isTaken && {
        pages: entry.changes.reduce(
          (pages, change) => change.apply(pages),
          now.current.pages,
        ),
      }),
    });
    if (isTaken && now.current.stage === "done") keep(entry.remark, true);
  };

  return {
    work,
    proposed:
      work.versions.find(({ id }) => id === work.shown)?.pages ??
      proposedOf(work),
    isOld: work.shown !== undefined && work.shown !== work.versions[0]?.id,
    nameOf: agent.nameOf,
    offersFor: agent.offersFor,
    begin: (text: string, kind: Kind) => {
      update({ ...emptyWork, stage: "direction", kind });
      say({ kind: "user", text });
      void run("read");
    },
    choose: (question: string, value: string) =>
      update({ direction: { ...now.current.direction, [question]: value } }),
    toOutline: (answers: readonly string[]) => {
      say({ kind: "user", text: answers.join("\n") });
      void run("plan");
    },
    setOutline: (outline: readonly OutlineItem[]) => update({ outline }),
    make: () => {
      say({ kind: "user", text: t.makeIt });
      update({ stage: "making" });
      void run("make");
    },
    tell: (text: string, place?: Place) => {
      const { stage, busy, waiting } = now.current;
      say({
        kind: "user",
        text,
        place: place && agent.nameOf(proposedOf(now.current), place),
      });
      if (stage === "direction" || stage === "outline") {
        say({
          kind: "agent",
          text: stage === "direction" ? t.answerFirst : t.outlineHere,
        });
        return;
      }
      update({ waiting: [...waiting, { text, place }], shown: undefined });
      if (busy === undefined) void run(stage === "making" ? "make" : "mend");
    },
    stop: () => {
      const { busy, stage } = now.current;
      running.current?.abort();
      update({
        busy: undefined,
        drawing: undefined,
        waiting: [],
        unfinished: busy === "mend" && stage === "done" ? undefined : busy,
      });
      say({ kind: "stopped" });
    },
    goOn: () => {
      if (work.unfinished !== undefined) void run(work.unfinished);
    },
    settle,
    // An open change at that place is taken with it, for its words are what was changed.
    write: (place: Place, field: string, text: string) => {
      for (const entry of now.current.entries)
        if (
          entry.kind === "changes" &&
          entry.changes.some(
            ({ page, blocks }) =>
              page === place.page && blocks.includes(place.block ?? ""),
          )
        )
          settle(entry.id, true);
      update({
        pages: replaced(now.current.pages, place.page, (page) =>
          withText(page, place.block ?? "", field, text),
        ),
      });
      if (now.current.stage === "done") keep(t.byHand, false);
    },
    showKind: (kind: Kind) => update({ kind }),
    show: (shown: string | undefined) => update({ shown }),
    returnTo: (id: string) => {
      const version = now.current.versions.find((each) => each.id === id);
      if (version === undefined) return;
      update({
        pages: version.pages,
        entries: now.current.entries.map((entry) =>
          entry.kind === "changes" && entry.state === "open"
            ? { ...entry, state: "left" }
            : entry,
        ),
      });
      keep(t.returned(version.name), false);
    },
    restart: () => {
      running.current?.abort();
      update({ ...emptyWork, busy: undefined, unfinished: undefined });
    },
  };
}

type DistributedOmit<Type, Key extends PropertyKey> = Type extends unknown
  ? Omit<Type, Key>
  : never;

type Studio = ReturnType<typeof useStudio>;

// The paper keeps its colours in the dark, as the file does.
export const ink = {
  ground: "#ffffff",
  panel: "#f7f5ef",
  strong: "#2a241d",
  text: "#413b33",
  quiet: "#696259",
  line: "#e3dfd6",
  bar: "#d2cdc3",
  gold: "#f3d07d",
  tint: "#f6e6c0",
  deep: "#3e2c18",
} as const;

// A page is laid out as if it were 640 px wide and grows as a whole, so its sizes are those of the tokens.
export const pageWidth = 640;
const u = (pixels: number) => `calc(${(pixels / pageWidth) * 100} * 1cqw)`;

export const sizes = {
  label: 12,
  note: 13,
  body: 14,
  title: 20,
  figure: 28,
  cover: 32,
} as const;

const letters = (size: keyof typeof sizes, bold = false) =>
  ({
    fontSize: u(sizes[size]),
    lineHeight: 1.5,
    fontWeight: bold ? 700 : 400,
  }) as const;

// What each kind of file can show: PowerPoint has plain round corners, a table in Word has none.
export const cornersOf = (kind: Kind) =>
  ({
    "--page-corner": kind === "pdf" ? "squircle" : "round",
    "--page-extent": { pdf: "var(--squircle-extent)", pptx: 1, docx: 0 }[kind],
    "--page-offset": kind === "pdf" ? "var(--squircle-offset)" : 1,
  }) as CSSProperties;

// The corner of a token in the size of the page: of what lies so far inside of it, or with less than 0 around it. What is
// around a square is square.
const radius = (token: string, inside = 0) =>
  `calc(clamp(0px, var(${token}) * var(--page-extent) - ${inside}px * var(--page-offset), var(${token}) * 99) * tan(atan2(100cqw, ${pageWidth}px)))`;
const corner = (token: string, inside = 0) =>
  ({
    borderRadius: radius(token, inside),
    cornerShape: "var(--page-corner)",
  }) as CSSProperties;

interface Writing {
  readonly page: string;
  readonly block: string;
  readonly field: string;
  readonly label: string;
  readonly onSave: (text: string) => void;
  readonly onLeave: () => void;
}

interface ContentProps {
  readonly page: Sheet;
  readonly kind: Kind;
  readonly writing?: Writing | undefined;
  // What lies over a block, such as the button to say something about it.
  readonly over?: (block: string) => ReactNode;
}

export function PageContent({ page, kind, writing, over }: ContentProps) {
  const words = (block: string, field: string, text: string) =>
    writing?.page === page.id &&
    writing.block === block &&
    writing.field === field ? (
      <InlineEdit
        label={writing.label}
        initial={text}
        selectAll
        onSave={(next) =>
          next.trim() === "" || next === text
            ? writing.onLeave()
            : writing.onSave(next.trim())
        }
        onCancel={writing.onLeave}
        style={{
          zIndex: 2,
          borderRadius: "var(--radius-tag)",
          boxShadow: "0 0 0 4px var(--color-accent-fill)",
        }}
      />
    ) : (
      <span data-field={field}>{text}</span>
    );
  // The ring of a remark is parallel to the block it lies around.
  const ringAround = (block: Block | undefined) =>
    ({
      position: "relative",
      minWidth: 0,
      "--ring-radius":
        block === undefined || block.kind === "text"
          ? radius("--radius-tag")
          : radius("--radius-inside", -ringGap),
    }) as CSSProperties;
  const title = (size: "title" | "cover") => (
    <div data-block="title" style={ringAround(undefined)}>
      <strong
        style={{
          ...letters(size, true),
          display: "grid",
          color: size === "cover" ? undefined : ink.strong,
          lineHeight: 1.35,
          textWrap: "balance",
        }}
      >
        {words("title", "title", page.title)}
      </strong>
      {over?.("title")}
    </div>
  );
  const drawn = (block: Block) => (
    <div key={block.id} data-block={block.id} style={ringAround(block)}>
      <BlockContent
        block={block}
        kind={kind}
        words={(field, text) => words(block.id, field, text)}
      />
      {over?.(block.id)}
    </div>
  );
  if (page.id === "cover") {
    const [lead, ...facts] = page.blocks;
    return (
      <div
        style={{
          display: "grid",
          gridTemplateRows: "minmax(0, 1fr) auto",
          flex: 1,
          minHeight: u(360),
          padding: u(8),
        }}
      >
        <div
          style={{
            ...corner("--radius-inside"),
            display: "grid",
            alignContent: "end",
            gap: u(8),
            padding: `${u(28)} ${u(24)}`,
            background: ink.deep,
            color: ink.ground,
          }}
        >
          {title("cover")}
          {lead && drawn(lead)}
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            alignItems: "center",
            gap: u(16),
            minHeight: u(88),
            padding: `${u(16)} ${u(24)}`,
          }}
        >
          {facts.map(drawn)}
        </div>
      </div>
    );
  }
  const [chart, ...beside] = page.blocks;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: u(16),
        flex: 1,
        padding: `${u(28)} ${u(32)}`,
      }}
    >
      {title("title")}
      {chart?.kind === "chart" && beside.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)",
            alignItems: "start",
            gap: u(16),
          }}
        >
          {drawn(chart)}
          <div style={{ display: "grid", gap: u(16) }}>{beside.map(drawn)}</div>
        </div>
      ) : (
        page.blocks.map(drawn)
      )}
    </div>
  );
}

const ringGap = 7;

const panelOnPage = {
  ...corner("--radius-inside"),
  padding: u(16),
  background: ink.panel,
} as const;

interface BlockContentProps {
  readonly block: Block;
  readonly kind: Kind;
  readonly words: (field: string, text: string) => ReactNode;
}

function BlockContent({ block, kind, words }: BlockContentProps) {
  switch (block.kind) {
    case "text":
      return (
        <div style={{ ...letters("body"), display: "grid" }}>
          {words("text", block.text)}
        </div>
      );
    case "figures":
      return (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${block.items.length}, minmax(0, 1fr))`,
            gap: u(12),
          }}
        >
          {block.items.map(({ value, unit, label }, index) => (
            <div key={index} style={panelOnPage}>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: u(5),
                  color: ink.strong,
                  whiteSpace: "nowrap",
                }}
              >
                <strong style={{ ...letters("figure", true), lineHeight: 1.3 }}>
                  {words(`items.${index}.value`, value)}
                </strong>
                <span style={letters("note", true)}>
                  {words(`items.${index}.unit`, unit)}
                </span>
              </div>
              <div style={{ ...letters("label"), color: ink.quiet }}>
                {words(`items.${index}.label`, label)}
              </div>
            </div>
          ))}
        </div>
      );
    case "list":
      return block.look === "points" ? (
        <ol
          style={{
            ...panelOnPage,
            display: "grid",
            margin: 0,
            paddingBlock: u(6),
            listStyle: "none",
          }}
        >
          {block.items.map(({ head }, index) => (
            <li
              key={index}
              style={{
                ...letters("body"),
                display: "flex",
                alignItems: "center",
                gap: u(12),
                minHeight: u(32),
                borderBlockStart:
                  index === 0 ? undefined : `1px solid ${ink.line}`,
              }}
            >
              <span
                style={{
                  ...letters("label", true),
                  ...corner("--radius-tag"),
                  display: "grid",
                  placeItems: "center",
                  flex: "none",
                  width: u(20),
                  height: u(20),
                  background: kind === "docx" ? undefined : ink.tint,
                  color: ink.strong,
                }}
              >
                {index + 1}
              </span>
              {words(`items.${index}.head`, head)}
            </li>
          ))}
        </ol>
      ) : (
        <ol
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${block.items.length}, minmax(0, 1fr))`,
            gap: u(12),
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {block.items.map(({ mark, head, body }, index) => (
            <li
              key={index}
              style={{
                display: "grid",
                gridTemplateRows: "auto minmax(0, 1fr)",
                gap: u(12),
              }}
            >
              {mark !== undefined && (
                <span
                  style={{
                    ...letters("label", true),
                    display: "flex",
                    alignItems: "center",
                    gap: u(8),
                    color: ink.strong,
                  }}
                >
                  {kind !== "docx" && (
                    <span
                      style={{
                        flex: "none",
                        width: u(10),
                        height: u(10),
                        borderRadius: "var(--radius-full)",
                        background: ink.gold,
                      }}
                    />
                  )}
                  {words(`items.${index}.mark`, mark)}
                  {kind !== "docx" && index < block.items.length - 1 && (
                    <span
                      style={{
                        flex: 1,
                        borderBlockEnd: `1px solid ${ink.bar}`,
                      }}
                    />
                  )}
                </span>
              )}
              <div
                style={{
                  ...panelOnPage,
                  gridRow: mark === undefined ? "1 / -1" : undefined,
                  display: "grid",
                  alignContent: "start",
                  gap: u(4),
                }}
              >
                <strong style={{ ...letters("body", true), color: ink.strong }}>
                  {words(`items.${index}.head`, head)}
                </strong>
                {body !== undefined && (
                  <span style={letters("note")}>
                    {words(`items.${index}.body`, body)}
                  </span>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div
          style={{
            ...corner("--radius-inside"),
            padding: u(4),
            boxShadow: `inset 0 0 0 1px ${ink.line}`,
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "separate",
              borderSpacing: 0,
              tableLayout: "fixed",
            }}
          >
            <tbody>
              {block.rows.map((row, at) => (
                <tr key={at}>
                  {row.map((cell, column) => {
                    const isLast = column === row.length - 1;
                    const isFoot = at === block.rows.length - 1;
                    const round = radius("--radius-inside", 4);
                    return (
                      <td
                        key={column}
                        style={{
                          ...letters(
                            "note",
                            at === 0 || column === 0 || isLast,
                          ),
                          cornerShape: "var(--page-corner)",
                          height: u(36),
                          padding: `${u(4)} ${u(12)}`,
                          borderBlockEnd: isFoot
                            ? undefined
                            : `1px solid ${ink.line}`,
                          borderStartStartRadius:
                            isLast && at === 0 ? round : undefined,
                          borderStartEndRadius:
                            isLast && at === 0 ? round : undefined,
                          borderEndStartRadius:
                            isLast && isFoot ? round : undefined,
                          borderEndEndRadius:
                            isLast && isFoot ? round : undefined,
                          background: isLast ? ink.tint : undefined,
                          color: ink.strong,
                          verticalAlign: "middle",
                        }}
                      >
                        {words(`rows.${at}.${column}`, cell)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "chart":
      return <Chart block={block} kind={kind} words={words} />;
  }
}

function Chart({
  block,
  kind,
  words,
}: BlockContentProps & { readonly block: { readonly kind: "chart" } & Block }) {
  const { values, labels, look } = block;
  const most = Math.max(...values, 1);
  const last = values.length - 1;
  const heightOf = (value: number) => (value / most) * 132;
  const free = radius("--radius-tag");
  return (
    <div
      data-chart
      style={{
        // In Word it is a picture, which keeps every corner.
        ...(kind === "docx" && cornersOf("pdf")),
        ...panelOnPage,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: u(6) }}>
        <strong style={{ ...letters("note", true), color: ink.strong }}>
          {words("name", block.name)}
        </strong>
        <span style={{ ...letters("label"), color: ink.quiet }}>
          {words("unit", block.unit)}
        </span>
      </div>
      <div
        style={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: `repeat(${values.length}, minmax(0, 1fr))`,
          alignItems: "end",
          height: u(160),
          borderBlockEnd: `1px solid ${ink.bar}`,
        }}
      >
        {look === "line" && (
          <svg
            viewBox={`0 0 ${values.length * 10} 132`}
            preserveAspectRatio="none"
            aria-hidden
            style={{
              position: "absolute",
              insetInline: 0,
              insetBlockEnd: 0,
              width: "100%",
              height: u(132),
              overflow: "visible",
            }}
          >
            <polyline
              points={values
                .map((value, at) => `${at * 10 + 5},${132 - heightOf(value)}`)
                .join(" ")}
              fill="none"
              stroke={ink.deep}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
        {values.map((value, at) => (
          <div
            key={at}
            style={{ position: "relative", display: "grid", gap: u(2) }}
          >
            <span
              style={{
                ...letters("label", at === last),
                color: ink.strong,
                textAlign: "center",
                marginBlockEnd: look === "line" ? u(5) : 0,
              }}
            >
              {words(`values.${at}`, String(value))}
            </span>
            <span
              style={{
                width: "62%",
                height: u(heightOf(value)),
                margin: "0 auto",
                // The bars of a chart one can edit in PowerPoint are square.
                borderRadius: kind === "pptx" ? 0 : `${free} ${free} 0 0`,
                cornerShape: "var(--page-corner)",
                background:
                  look === "line"
                    ? undefined
                    : at === last
                      ? ink.gold
                      : ink.bar,
              }}
            />
          </div>
        ))}
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${values.length}, minmax(0, 1fr))`,
          paddingBlockStart: u(4),
          textAlign: "center",
        }}
      >
        {labels.map((label, at) => (
          <span key={at} style={{ ...letters("label"), color: ink.quiet }}>
            {words(`labels.${at}`, label)}
          </span>
        ))}
      </div>
    </div>
  );
}

interface PaperProps {
  // One page of a slide show, or what stands on one page of a document.
  readonly children: ReactNode;
  readonly kind: Kind;
  readonly small?: boolean;
}

function Paper({ children, kind, small = false }: PaperProps) {
  const isDocument = kind === "docx";
  const height = u(pageWidth * (isDocument ? 1.414 : 0.5625));
  return (
    <div style={{ containerType: "inline-size", width: "100%" }}>
      <div
        className="ui-lined"
        style={{
          ...cornersOf(isDocument ? "pdf" : kind),
          borderRadius: `max(${radius("--radius-card")}, ${radius("--radius-inside", -8)})`,
          cornerShape: "var(--page-corner)",
          overflow: "hidden",
          background: ink.ground,
          color: ink.text,
          overflowWrap: "anywhere",
        }}
      >
        <div
          style={{
            ...cornersOf(kind),
            display: "flex",
            flexDirection: "column",
            gap: isDocument ? u(6) : undefined,
            minHeight: height,
            maxHeight: small ? height : undefined,
          }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}

const gridOf = (pages: readonly Sheet[], isDocument: boolean) =>
  isDocument
    ? pages.flatMap((page, at) =>
        at % 2 === 0 ? [[page, ...pages.slice(at + 1, at + 2)]] : [],
      )
    : pages.map((page) => [page]);

interface SpotProps {
  readonly label: string;
  readonly isLit: boolean;
  readonly isWorking: boolean;
  readonly onPress: (spot: HTMLButtonElement, x: number, y: number) => void;
  readonly onWrite: (spot: HTMLButtonElement, x: number, y: number) => void;
}

// Lies over a block: a press says something about it, a double press changes the word below the pointer.
function Spot({ label, isLit, isWorking, onPress, onWrite }: SpotProps) {
  const [isPointed, setIsPointed] = useState(false);
  return (
    <>
      <button
        type="button"
        className="ui-hover-fade"
        aria-label={label}
        onPointerEnter={() => setIsPointed(true)}
        onPointerLeave={() => setIsPointed(false)}
        onClick={(event) =>
          onPress(event.currentTarget, event.clientX, event.clientY)
        }
        onDoubleClick={(event) =>
          onWrite(event.currentTarget, event.clientX, event.clientY)
        }
        style={{
          position: "absolute",
          inset: u(-ringGap),
          zIndex: 1,
          padding: 0,
          border: 0,
          borderRadius: "var(--ring-radius)",
          cornerShape: "var(--page-corner)",
          background: "none",
          boxShadow: isLit
            ? `inset 0 0 0 2px ${ink.gold}`
            : `inset 0 0 0 1.5px ${isPointed ? ink.bar : "transparent"}`,
          cursor: "pointer",
        }}
      />
      {isWorking && (
        <span
          style={{
            position: "absolute",
            insetBlockStart: u(-ringGap),
            insetInlineEnd: u(-ringGap),
            zIndex: 2,
            display: "grid",
            placeItems: "center",
            width: 28,
            height: 28,
            borderRadius: "var(--radius-button-compact)",
            background: "var(--color-accent-fill)",
            color: "var(--color-on-accent-fill)",
            translate: "30% -30%",
          }}
        >
          <Spinner size={16} />
        </span>
      )}
    </>
  );
}

// The words nearest to where the pointer is, or the first of the block for a keyboard.
function fieldAt(spot: HTMLElement, x: number, y: number): string | undefined {
  const fields = [
    ...(spot.parentElement?.querySelectorAll<HTMLElement>("[data-field]") ??
      []),
  ];
  const isByKey = x === 0 && y === 0;
  const distance = (field: HTMLElement) => {
    const box = field.getBoundingClientRect();
    return Math.hypot(
      Math.max(box.left - x, 0, x - box.right),
      Math.max(box.top - y, 0, y - box.bottom),
    );
  };
  const nearest = isByKey
    ? fields[0]
    : fields.toSorted((a, b) => distance(a) - distance(b))[0];
  return nearest?.dataset["field"];
}

interface DeskProps {
  readonly studio: Studio;
  readonly pages: readonly Sheet[];
  readonly lit: readonly Place[];
  readonly isLocked: boolean;
  // A page to bring into view, anew with every object.
  readonly wanted: { readonly page: string } | undefined;
  readonly onTell: (text: string, place: Place) => void;
}

function Desk({ studio, pages, lit, isLocked, wanted, onTell }: DeskProps) {
  const t = useTexts(texts);
  const { work, nameOf } = studio;
  const isDocument = work.kind === "docx";
  const view = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isAsking, setIsAsking] = useState(false);
  const [spot, setSpot] = useState<{
    readonly place: Place;
    readonly anchor: HTMLElement;
    readonly field: string | undefined;
  }>();
  const [writing, setWriting] = useState<{
    readonly page: string;
    readonly block: string;
    readonly field: string;
  }>();
  const drawing = work.outline.find(({ id }) => id === work.drawing);
  const sheets = gridOf(
    drawing === undefined ? pages : [...pages, { ...drawing, blocks: [] }],
    isDocument,
  );

  const goTo = (at: number) => {
    const box = view.current;
    const sheet = box?.querySelectorAll("[data-sheet]")[at];
    if (!box || !sheet) return;
    box.scrollTo({
      top:
        box.scrollTop +
        sheet.getBoundingClientRect().top -
        box.getBoundingClientRect().top -
        12,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  };
  const goToPage = (page: string) =>
    goTo(sheets.findIndex((sheet) => sheet.some(({ id }) => id === page)));
  const latestGo = useRef(goToPage);
  useEffect(() => {
    latestGo.current = goToPage;
  });
  useEffect(() => {
    if (wanted !== undefined) latestGo.current(wanted.page);
  }, [wanted]);
  useEffect(() => {
    if (work.drawing !== undefined) latestGo.current(work.drawing);
  }, [work.drawing]);

  const look = () => {
    const box = view.current;
    if (box === null) return;
    const { top } = box.getBoundingClientRect();
    const all = [...box.querySelectorAll("[data-sheet]")];
    const isAtEnd =
      box.scrollTop > 0 &&
      box.scrollTop + box.clientHeight >= box.scrollHeight - 1;
    // The first of which half can be seen.
    const at = isAtEnd
      ? -1
      : all.findIndex((sheet) => {
          const { bottom, height } = sheet.getBoundingClientRect();
          return bottom - top > Math.min(height, box.clientHeight) / 2;
        });
    setCurrent(at < 0 ? all.length - 1 : at);
  };

  const write = (place: Place, field: string | undefined) => {
    setIsAsking(false);
    if (place.block !== undefined && field !== undefined)
      setWriting({ page: place.page, block: place.block, field });
  };
  const tell = (text: string) => {
    if (spot !== undefined) onTell(text, spot.place);
    setIsAsking(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flex: 1,
        flexDirection: "column",
        minHeight: 0,
      }}
    >
      <ol
        aria-label={t.pages}
        style={{
          display: "flex",
          flex: "none",
          justifyContent: "center",
          gap: "var(--space-4)",
          margin: 0,
          padding: "var(--space-2) var(--space-8) var(--space-4)",
          listStyle: "none",
        }}
      >
        {sheets.map((sheet, at) => (
          <li
            key={sheet[0]?.id}
            style={{
              position: "relative",
              flex: `0 1 ${isDocument ? 34 : 64}px`,
              minWidth: 0,
            }}
          >
            <div inert>
              <Paper kind={work.kind} small>
                {sheet.map((page) => (
                  <PageContent key={page.id} page={page} kind={work.kind} />
                ))}
              </Paper>
            </div>
            <button
              type="button"
              className="ui-hover-fade"
              aria-label={t.goToPage(at + 1)}
              aria-current={at === current || undefined}
              onClick={() => goTo(at)}
              style={{
                position: "absolute",
                inset: -3,
                padding: 0,
                border: 0,
                borderRadius: "var(--radius-tag)",
                background: "none",
                boxShadow:
                  at === current
                    ? "inset 0 0 0 2px var(--color-accent-fill)"
                    : undefined,
                cursor: "pointer",
              }}
            />
          </li>
        ))}
      </ol>
      <ScrollArea
        viewportRef={view}
        viewportProps={{ onScroll: look, style: { marginInlineEnd: 0 } }}
        style={{ flex: 1 }}
      >
        <div
          style={{
            display: "grid",
            gap: "var(--space-8)",
            justifyItems: "center",
            padding: "var(--space-4) var(--space-8) var(--space-16)",
          }}
        >
          {sheets.map((sheet, at) => {
            const [first] = sheet;
            const isMade = first?.blocks.length !== 0;
            return (
              <section
                key={first?.id}
                data-sheet
                aria-label={t.placePage(at + 1)}
                style={{ width: "100%", maxWidth: isDocument ? 480 : 760 }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: 32,
                    color: "var(--color-text-3)",
                    fontSize: "var(--text-label)",
                  }}
                >
                  <span className="ui-tabular">{at + 1}</span>
                  {!isDocument && !isLocked && isMade && first && (
                    <IconButton
                      label={t.tellPage(at + 1)}
                      size="compact"
                      tone="plain"
                      tooltipAlign="end"
                      onClick={(event) => {
                        setSpot({
                          place: { page: first.id },
                          anchor: event.currentTarget,
                          field: undefined,
                        });
                        setIsAsking(true);
                      }}
                    >
                      <Icon icon={MessageSquarePlus} />
                    </IconButton>
                  )}
                </div>
                <Paper kind={work.kind}>
                  {sheet.map((page) => (
                    <ContentTransition
                      key={page.id}
                      value={page.blocks.length === 0 ? "drawing" : "made"}
                      style={{ display: "grid", flex: isDocument ? "none" : 1 }}
                    >
                      {page.blocks.length === 0 && drawing?.id === page.id ? (
                        <div
                          style={{
                            display: "grid",
                            alignContent: "start",
                            gap: u(16),
                            minHeight: u(360),
                            padding: `${u(28)} ${u(32)}`,
                          }}
                        >
                          <strong
                            style={{
                              ...letters("title", true),
                              color: ink.strong,
                            }}
                          >
                            {page.title}
                          </strong>
                          <span style={letters("body")}>
                            <ShimmerText>
                              {t.makingPage(pages.length + 1)}
                            </ShimmerText>
                          </span>
                          <SkeletonGroup>
                            <SkeletonShape shape="text" count={3} />
                          </SkeletonGroup>
                        </div>
                      ) : (
                        <div
                          style={{
                            display: "flex",
                            flexDirection: "column",
                            minHeight: isDocument ? undefined : u(360),
                          }}
                        >
                          <PageContent
                            page={page}
                            kind={work.kind}
                            writing={
                              writing && {
                                ...writing,
                                label: t.words,
                                onSave: (text) => {
                                  setWriting(undefined);
                                  studio.write(writing, writing.field, text);
                                },
                                onLeave: () => setWriting(undefined),
                              }
                            }
                            over={(block) => {
                              const place = { page: page.id, block };
                              const isHere = (each: Place | undefined) =>
                                each?.page === page.id && each.block === block;
                              if (isHere(writing)) return null;
                              const isLit =
                                lit.some(isHere) ||
                                (isAsking && isHere(spot?.place));
                              if (isLocked && !isLit) return null;
                              return (
                                <Spot
                                  label={nameOf(pages, place)}
                                  isLit={isLit}
                                  isWorking={work.waiting.some((remark) =>
                                    isHere(remark.place),
                                  )}
                                  onPress={(anchor, x, y) => {
                                    if (isLocked) return;
                                    setSpot({
                                      place,
                                      anchor,
                                      field: fieldAt(anchor, x, y),
                                    });
                                    setIsAsking(true);
                                  }}
                                  onWrite={(anchor, x, y) => {
                                    if (!isLocked)
                                      write(place, fieldAt(anchor, x, y));
                                  }}
                                />
                              );
                            }}
                          />
                        </div>
                      )}
                    </ContentTransition>
                  ))}
                </Paper>
              </section>
            );
          })}
        </div>
      </ScrollArea>
      <Popover open={isAsking && !isLocked} onOpenChange={setIsAsking}>
        {spot !== undefined && (
          <PopoverContent
            padded
            anchor={spot.anchor}
            align="start"
            finalFocus={writing === undefined}
          >
            <PopoverTitle>{nameOf(pages, spot.place)}</PopoverTitle>
            <Composer
              label={t.change}
              placeholder={t.changeHint}
              maxRows={4}
              onSend={tell}
            />
            <SuggestionList label={t.offers} onSend={tell}>
              {studio.offersFor(pages, spot.place).map((offer) => (
                <Suggestion key={offer}>{offer}</Suggestion>
              ))}
            </SuggestionList>
            {spot.field !== undefined && (
              <Button
                tone="secondary"
                leading={<Icon icon={Pencil} />}
                onClick={() => write(spot.place, spot.field)}
              >
                {t.writeByHand}
              </Button>
            )}
          </PopoverContent>
        )}
      </Popover>
    </div>
  );
}

interface TalkProps {
  readonly studio: Studio;
  readonly onShowPage: (page: string) => void;
}

function Talk({ studio, onShowPage }: TalkProps) {
  const t = useTexts(texts);
  const { work, settle, tell } = studio;
  const { entries, busy, unfinished, stage } = work;
  const isOpen = openChanges(entries).length > 0;
  const said = {
    read: t.reading,
    plan: t.planning,
    make: work.waiting.length > 0 ? t.mending : t.making,
    mend: t.mending,
  } as const;

  const show = (entry: Entry) => {
    switch (entry.kind) {
      case "user":
        return (
          <Message from="user">
            <MessageContent>
              {entry.place !== undefined && (
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "var(--space-2)",
                    color: "var(--color-text-2)",
                    fontSize: "var(--text-note)",
                  }}
                >
                  <Icon icon={MapPin} size={14} />
                  {entry.place}
                </span>
              )}
              {entry.text}
            </MessageContent>
          </Message>
        );
      case "agent":
        return (
          <Message from="agent">
            <MessageContent>{entry.text}</MessageContent>
            {entry.offers !== undefined && entry.offers.length > 0 && (
              <SuggestionList
                label={t.offers}
                disabled={busy !== undefined}
                onSend={(text) => tell(text)}
              >
                {entry.offers.map((offer) => (
                  <Suggestion key={offer}>{offer}</Suggestion>
                ))}
              </SuggestionList>
            )}
          </Message>
        );
      case "stopped":
        return <Marker>{t.stopped}</Marker>;
      case "changes": {
        if (entry.state !== "open")
          return entry.state === "taken" ? (
            <Marker icon={Check}>{t.taken}</Marker>
          ) : (
            <Marker icon={Undo2}>{t.left}</Marker>
          );
        const [only, ...others] = entry.changes;
        if (only === undefined || others.length > 0)
          return (
            <ChangeSummary
              title={t.manyPlaces(entry.changes.length)}
              places={entry.changes}
              onPlace={(id) => {
                const page = entry.changes.find((each) => each.id === id)?.page;
                if (page !== undefined) onShowPage(page);
              }}
              onTakeAll={() => settle(entry.id, true)}
              onLeaveAll={() => settle(entry.id, false)}
              leaveAllLabel={t.leaveAll}
            />
          );
        return (
          <ProposedChange
            before=""
            after=""
            reason={only.label}
            onTake={() => settle(entry.id, true)}
            onLeave={() => settle(entry.id, false)}
          >
            {typeof only.words === "string" ? (
              only.words
            ) : (
              <span style={{ whiteSpace: "pre-line" }}>
                <ChangedText {...only.words} />
              </span>
            )}
          </ProposedChange>
        );
      }
    }
  };

  return (
    <ChatThread
      style={{ height: "100%" }}
      streaming={busy !== undefined}
      footer={
        <>
          {unfinished !== undefined && (
            <Button tone="primary" onClick={studio.goOn}>
              {unfinished === "make" ? t.goOn : t.again}
            </Button>
          )}
          {stage === "done" && busy === undefined && !isOpen && (
            <SuggestionList label={t.offers} onSend={(text) => tell(text)}>
              {studio
                .offersFor(work.pages)
                .slice(-2)
                .map((offer) => (
                  <Suggestion key={offer}>{offer}</Suggestion>
                ))}
            </SuggestionList>
          )}
          <Composer
            label={t.tell}
            placeholder={t.tellHint}
            maxRows={5}
            working={busy !== undefined}
            onStop={studio.stop}
            onSend={(text) => tell(text)}
            {...((stage === "making" || stage === "done") && {
              onQueue: (text: string) => tell(text),
            })}
          />
        </>
      }
    >
      {entries.map((entry) => (
        <ChatThreadItem
          key={entry.id}
          message={entry.id}
          startsTurn={entry.kind === "user"}
        >
          {show(entry)}
        </ChatThreadItem>
      ))}
      {busy !== undefined && (
        <ChatThreadItem key="busy" message="busy">
          <Marker working>{said[busy]}</Marker>
        </ChatThreadItem>
      )}
    </ChatThread>
  );
}

const panel = {
  display: "grid",
  gap: "var(--space-10)",
  maxWidth: 640,
  margin: "0 auto",
  padding: "var(--space-10) var(--space-10) var(--space-12)",
} as const;

const heading = {
  margin: 0,
  color: "var(--color-text-strong)",
  fontSize: "var(--text-title)",
  lineHeight: "var(--leading-title)",
} as const;

const atEnd = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "flex-end",
  gap: "var(--group-gap)",
} as const;

function Direction({ studio }: { readonly studio: Studio }) {
  const t = useTexts(texts);
  const { work, choose } = studio;
  const questions = [
    {
      id: "reader",
      question: t.reader,
      options: [
        { value: "board", label: t.board, note: t.boardNote },
        { value: "staff", label: t.staff, note: t.staffNote },
        { value: "systems", label: t.systems, note: t.systemsNote },
      ],
    },
    {
      id: "goal",
      question: t.goal,
      options: [
        { value: "decide", label: t.decide, note: t.decideNote },
        { value: "trial", label: t.trial, note: t.trialNote },
        { value: "weigh", label: t.weigh, note: t.weighNote },
      ],
    },
    {
      id: "length",
      question: t.length,
      options: [
        { value: "full", label: t.full, note: t.fullNote },
        { value: "short", label: t.short, note: t.shortNote },
      ],
    },
  ];
  return (
    <ContentTransition
      value={work.asked}
      loading={!work.asked}
      skeleton={
        <div style={panel}>
          <SkeletonGroup>
            <SkeletonShape shape="card" count={2} />
          </SkeletonGroup>
          <SkeletonGroup>
            <SkeletonShape shape="card" count={2} />
          </SkeletonGroup>
        </div>
      }
      style={{ height: "100%" }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={panel}>
          <h2 style={heading}>{t.directionTitle}</h2>
          {questions.map(({ id, question, options }) => (
            <section
              key={id}
              style={{ display: "grid", gap: "var(--space-4)" }}
            >
              <strong id={`question-${id}`}>{question}</strong>
              <RadioGroup
                aria-labelledby={`question-${id}`}
                value={work.direction[id] ?? ""}
                onValueChange={(value) => choose(id, value)}
              >
                {options.map(({ value, label, note }) => (
                  <RadioTile key={value} value={value} note={note}>
                    {label}
                  </RadioTile>
                ))}
              </RadioGroup>
            </section>
          ))}
          <div style={atEnd}>
            <Button
              tone="primary"
              disabled={work.busy !== undefined}
              onClick={() =>
                studio.toOutline(
                  questions.map(
                    ({ id, options }) =>
                      options.find(({ value }) => value === work.direction[id])
                        ?.label ?? "",
                  ),
                )
              }
            >
              {t.toOutline}
            </Button>
          </div>
        </div>
      </ScrollArea>
    </ContentTransition>
  );
}

const rowGap = 8;
const settlingMs = 180;

interface Drag {
  readonly from: number;
  readonly to: number;
  readonly y: number;
  readonly heights: readonly number[];
  readonly isSettling: boolean;
}

// Where a row goes when it takes the place of another one, past the rows between them.
const wayOf = (from: number, to: number, heights: readonly number[]) => {
  const passed = heights.slice(
    Math.min(from, to + 1),
    Math.max(from + 1, to + 1),
  );
  const between = to > from ? passed.slice(1) : heights.slice(to, from);
  const way = between.reduce((sum, height) => sum + height + rowGap, 0);
  return to > from ? way : -way;
};

function placeOver(from: number, y: number, heights: readonly number[]) {
  const middle = (at: number) =>
    wayOf(from, at, heights) + (at > from ? -1 : 1) * ((heights[at] ?? 0) / 2);
  let to = from;
  while (to < heights.length - 1 && y > middle(to + 1)) to += 1;
  while (to > 0 && y < middle(to - 1)) to -= 1;
  return to;
}

function Outline({ studio }: { readonly studio: Studio }) {
  const t = useTexts(texts);
  const { work, setOutline } = studio;
  const items = work.outline;
  const list = useRef<HTMLOListElement>(null);
  const [drag, setDrag] = useState<Drag>();
  const [renamed, setRenamed] = useState<string>();

  const heightsNow = () =>
    [...(list.current?.children ?? [])].map(
      (row) => (row as HTMLElement).offsetHeight,
    );
  const settle = (
    from: number,
    to: number,
    heights: readonly number[],
    grip: HTMLElement,
  ) => {
    setDrag({
      from,
      to,
      heights,
      y: wayOf(from, to, heights),
      isSettling: true,
    });
    window.setTimeout(() => {
      const next = [...items];
      next.splice(to, 0, ...next.splice(from, 1));
      setOutline(next);
      setDrag(undefined);
      requestAnimationFrame(() => grip.focus());
    }, settlingMs);
  };
  const take = (from: number, event: PointerEvent<HTMLElement>) => {
    if (drag !== undefined || event.button !== 0) return;
    const heights = heightsNow();
    const grip = event.currentTarget;
    let to = from;
    followPointer(event, {
      cursor: "grabbing",
      draw: (_, y) => {
        to = placeOver(from, y, heights);
        setDrag({ from, to, y, heights, isSettling: false });
      },
      drop: () => settle(from, to, heights, grip),
    });
  };
  const moveByKey = (from: number, event: KeyboardEvent<HTMLElement>) => {
    const by = event.key === "ArrowUp" ? -1 : event.key === "ArrowDown" ? 1 : 0;
    if (by === 0) return;
    event.preventDefault();
    const to = from + by;
    if (drag === undefined && to >= 0 && to < items.length)
      settle(from, to, heightsNow(), event.currentTarget);
  };
  const shiftOf = (at: number) => {
    if (drag === undefined) return 0;
    const { from, to, y, heights } = drag;
    const step = (heights[from] ?? 0) + rowGap;
    if (at === from) return y;
    if (at > from && at <= to) return -step;
    return at < from && at >= to ? step : 0;
  };
  const numberOf = (at: number) =>
    at === drag?.from ? drag.to + 1 : at + 1 + Math.sign(shiftOf(at));

  return (
    <ScrollArea style={{ height: "100%" }}>
      <div style={{ ...panel, gap: "var(--space-8)" }}>
        <h2 style={heading}>{t.outlineTitle}</h2>
        <ol
          ref={list}
          style={{
            display: "grid",
            gap: rowGap,
            margin: 0,
            padding: 0,
            listStyle: "none",
          }}
        >
          {items.map((item, at) => (
            <li
              key={item.id}
              className="ui-lined"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--space-4)",
                zIndex: at === drag?.from ? 1 : undefined,
                minHeight: 60,
                padding: "var(--space-4)",
                borderRadius: "var(--surface-radius-control)",
                cornerShape: "squircle",
                background: "var(--color-surface)",
                boxShadow:
                  at === drag?.from ? "var(--shadow-floating)" : undefined,
                translate: `0 ${shiftOf(at)}px`,
                transition:
                  drag === undefined || (at === drag.from && !drag.isSettling)
                    ? "none"
                    : `translate ${settlingMs}ms var(--ease-move)`,
              }}
            >
              <IconButton
                label={t.move(item.title)}
                size="compact"
                tone="plain"
                tooltip={false}
                disabled={items.length === 1}
                onPointerDown={(event) => take(at, event)}
                onKeyDown={(event) => moveByKey(at, event)}
                style={{ cursor: "grab", touchAction: "none" }}
              >
                <Icon icon={GripVertical} />
              </IconButton>
              <span
                className="ui-tabular"
                style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
              >
                {numberOf(at)}
              </span>
              <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
                {renamed === item.id ? (
                  <InlineEdit
                    label={t.heading}
                    placeholder={t.heading}
                    initial={item.title}
                    selectAll
                    onSave={(title) => {
                      setRenamed(undefined);
                      setOutline(
                        items.map((each) =>
                          each.id === item.id && title.trim() !== ""
                            ? { ...each, title: title.trim() }
                            : each,
                        ),
                      );
                    }}
                    onCancel={() => setRenamed(undefined)}
                    style={{
                      borderRadius: "var(--radius-tag)",
                      boxShadow: "0 0 0 3px var(--color-accent-fill)",
                      color: "var(--color-text-strong)",
                      fontWeight: 700,
                    }}
                  />
                ) : (
                  <strong
                    style={{
                      color: "var(--color-text-strong)",
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.title}
                  </strong>
                )}
                {item.line !== "" && (
                  <span
                    style={{
                      color: "var(--color-text-2)",
                      fontSize: "var(--text-note)",
                      lineHeight: "var(--leading-note)",
                    }}
                  >
                    {item.line}
                  </span>
                )}
              </span>
              <span style={{ display: "flex", gap: "var(--space-1)" }}>
                <IconButton
                  label={t.rename(item.title)}
                  size="compact"
                  tone="plain"
                  tooltip={false}
                  onClick={() => setRenamed(item.id)}
                >
                  <Icon icon={Pencil} />
                </IconButton>
                <IconButton
                  label={t.remove(item.title)}
                  size="compact"
                  tone="plain"
                  tooltip={false}
                  disabled={items.length === 1}
                  onClick={() =>
                    setOutline(items.filter(({ id }) => id !== item.id))
                  }
                >
                  <Icon icon={Trash2} />
                </IconButton>
              </span>
            </li>
          ))}
        </ol>
        <div style={atEnd}>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            onClick={() => {
              const id = crypto.randomUUID();
              setOutline([...items, { id, title: t.newPage, line: "" }]);
              setRenamed(id);
            }}
          >
            {t.addPage}
          </Button>
          <Button
            tone="primary"
            disabled={work.busy !== undefined}
            onClick={studio.make}
          >
            {t.makeIt}
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}

function Start({ studio }: { readonly studio: Studio }) {
  const t = useTexts(texts);
  const isPhone = useNarrow(720);
  const [kind, setKind] = useState<Kind>("pptx");
  return (
    <ScrollArea style={{ height: "100%" }}>
      <div
        style={{
          display: "grid",
          alignContent: "center",
          gap: "var(--space-10)",
          minHeight: isPhone ? 560 : 600,
          maxWidth: 720,
          margin: "0 auto",
          padding: "var(--space-8)",
        }}
      >
        <h2
          style={{
            ...heading,
            fontSize: "var(--text-page)",
            lineHeight: "var(--leading-page)",
            textAlign: "center",
          }}
        >
          {t.startTitle}
        </h2>
        <Composer
          label={t.request}
          placeholder={t.requestHint}
          minRows={3}
          onSend={(text) => studio.begin(text, kind)}
          tools={
            <SegmentedControl
              label={t.fileKind}
              size="compact"
              options={[
                { value: "pptx", label: t.slides },
                { value: "docx", label: t.paper },
                { value: "pdf", label: t.pdf },
              ]}
              value={kind}
              onValueChange={setKind}
            />
          }
        />
        <SuggestionList
          layout="grid"
          label={t.starts}
          style={{
            gridTemplateColumns: isPhone
              ? "minmax(0, 1fr)"
              : "repeat(3, minmax(0, 1fr))",
          }}
        >
          <Suggestion
            icon={Presentation}
            onClick={() => studio.begin(t.ask, "pptx")}
          >
            {t.startSlides}
          </Suggestion>
          <Suggestion
            icon={FileText}
            onClick={() => studio.begin(t.ask, "docx")}
          >
            {t.startPaper}
          </Suggestion>
          <Suggestion
            icon={ScrollText}
            onClick={() => studio.begin(t.ask, "pdf")}
          >
            {t.startPdf}
          </Suggestion>
        </SuggestionList>
      </div>
    </ScrollArea>
  );
}

// The files are made beforehand, one for each kind.
async function download(address: string, name: string) {
  const answer = await fetch(address);
  if (!answer.ok) throw new Error(`${address}: ${answer.status}`);
  const link = document.createElement("a");
  link.href = URL.createObjectURL(await answer.blob());
  link.download = name;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 60_000);
}

function Making({ opened: isOpened = false }: { readonly opened?: boolean }) {
  const t = useTexts(texts);
  const studio = useStudio(isOpened);
  const { work, proposed, isOld } = studio;
  const { stage, kind } = work;
  const isPhone = useNarrow(720);
  const [side, setSide] = useState<"talk" | "pages">("pages");
  const [look, setLook] = useState<"before" | "after">("after");
  const [wanted, setWanted] = useState<{ readonly page: string }>();
  const saving = useFeedback();
  const open = openChanges(work.entries);
  const latest = open.at(-1);
  const [followed, setFollowed] = useState(latest);
  if (latest !== followed) {
    setFollowed(latest);
    setLook("after");
    if (latest !== undefined) {
      const entry = work.entries.findLast((each) => each.kind === "changes");
      setWanted({ page: entry?.changes[0]?.page ?? latest.page });
    }
  }
  const firstPage = work.pages[0]?.id;
  const [wasDone, setWasDone] = useState(false);
  const isDone = stage === "done";
  if (isDone !== wasDone) {
    setWasDone(isDone);
    if (isDone && firstPage !== undefined) setWanted({ page: firstPage });
  }

  const hasChange = open.length > 0 && !isOld;
  const isBefore = hasChange && look === "before";
  const names = { pptx: "PowerPoint", docx: "Word", pdf: "PDF" } as const;

  if (stage === "start")
    return (
      <div style={{ height: "100dvh" }}>
        <Page>
          <Start studio={studio} />
        </Page>
      </div>
    );

  const talk = (
    <Talk
      studio={studio}
      onShowPage={(page) => {
        setSide("pages");
        setWanted({ page });
      }}
    />
  );
  const desk =
    stage === "direction" ? (
      <Direction studio={studio} />
    ) : stage === "outline" ? (
      <Outline studio={studio} />
    ) : (
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: "var(--space-4)",
            padding: "var(--space-5) var(--space-8) var(--space-4)",
          }}
        >
          <SegmentedControl
            label={t.fileKind}
            size="compact"
            options={[
              { value: "pptx", label: t.slides },
              { value: "docx", label: t.paper },
              { value: "pdf", label: t.pdf },
            ]}
            value={kind}
            onValueChange={studio.showKind}
          />
          {hasChange && (
            <SegmentedControl
              label={t.sides}
              size="compact"
              options={[
                { value: "before", label: t.before },
                { value: "after", label: t.after },
              ]}
              value={look}
              onValueChange={setLook}
            />
          )}
        </div>
        <Desk
          studio={studio}
          pages={isBefore ? work.pages : proposed}
          lit={
            isOld
              ? []
              : open.flatMap(({ page, blocks }) =>
                  blocks.map((block) => ({ page, block })),
                )
          }
          isLocked={isOld || isBefore}
          wanted={wanted}
          onTell={(text, place) => studio.tell(text, place)}
        />
      </div>
    );

  return (
    <div style={{ height: "100dvh" }}>
      <Page>
        <PageHeader>
          <PageTitle
            title={(isDone && work.pages[0]?.title) || t.newDocument}
          />
          {!isDone && !isPhone && (
            <PageHeaderNav
              aria-label={t.progress}
              style={{ marginInlineStart: "auto" }}
            >
              <StepTrack
                label={t.progress}
                steps={[
                  { id: "direction", label: t.stepDirection },
                  { id: "outline", label: t.stepOutline },
                  { id: "making", label: t.stepPages },
                ]}
                current={stage}
                style={{ width: 260 }}
              />
            </PageHeaderNav>
          )}
          <PageHeaderActions>
            <IconButton
              label={t.startAgain}
              tone="quiet"
              onClick={studio.restart}
            >
              <Icon icon={FilePlus2} />
            </IconButton>
            {isDone && (
              <>
                <Popover
                  onOpenChange={(isOpen) => {
                    if (!isOpen) studio.show(undefined);
                  }}
                >
                  <PopoverTrigger
                    render={
                      <Button
                        tone="secondary"
                        leading={<Icon icon={History} />}
                      />
                    }
                  >
                    {t.history}
                  </PopoverTrigger>
                  <PopoverContent padded align="end">
                    <PopoverTitle>{t.versions}</PopoverTitle>
                    <VersionList
                      label={t.versions}
                      versions={work.versions}
                      {...(work.shown !== undefined && { shown: work.shown })}
                      onShow={studio.show}
                      onReturn={studio.returnTo}
                      style={{ maxHeight: 420 }}
                    />
                  </PopoverContent>
                </Popover>
                <FeedbackButton
                  tone={hasChange ? "secondary" : "primary"}
                  leading={<Icon icon={Download} />}
                  feedback={saving.state}
                  onClick={() =>
                    void saving.run(() =>
                      download(
                        `documents/${t.file}.${kind}`,
                        `${work.pages[0]?.title ?? t.newDocument}.${kind}`,
                      ),
                    )
                  }
                >
                  {t.download(names[kind])}
                </FeedbackButton>
              </>
            )}
          </PageHeaderActions>
        </PageHeader>
        {isPhone ? (
          <>
            <div style={{ padding: "var(--space-4) var(--space-8) 0" }}>
              <SegmentedControl
                label={t.view}
                fill
                options={[
                  { value: "talk", label: t.conversation },
                  { value: "pages", label: t.pages },
                ]}
                value={side}
                onValueChange={setSide}
              />
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              {side === "talk" ? talk : desk}
            </div>
          </>
        ) : (
          <ResizablePanelGroup style={{ flex: 1, minHeight: 0 }}>
            <ResizablePanel
              defaultSize={288}
              minSize={240}
              maxSize={400}
              style={{ height: "100%" }}
            >
              {talk}
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel minSize={340} style={{ height: "100%" }}>
              {desk}
            </ResizablePanel>
          </ResizablePanelGroup>
        )}
      </Page>
    </div>
  );
}

function Reviewing() {
  return <Making opened />;
}

export default function DocumentMakingDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleWhole} flush of={Making} />
      <Example title={t.exampleReviewing} flush of={Reviewing} />
    </Examples>
  );
}
