import type { Script } from "./chat-script";
import { defineTexts } from "./define-texts";
import type {
  DocumentId,
  ItemId,
  PageId,
  PhaseId,
  PlaceId,
  PointId,
  QuoteId,
  WishId,
} from "./proposal-state";

// `words` are what a statement rests on, between the words around them.
export interface Quote {
  readonly before: string;
  readonly words: string;
  readonly after: string;
}

export interface ProposalTexts {
  readonly title: string;
  readonly note: string;
  readonly ask: string;
  // Of the money, as ISO code.
  readonly currency: string;
  readonly sign: string;
  readonly studio: string;
  readonly customer: string;
  readonly contact: string;
  readonly documents: Readonly<
    Record<
      DocumentId | "recording",
      { readonly file: string; readonly name: string }
    >
  >;
  readonly prices: Readonly<Record<ItemId, number>>;
  readonly budgets: { readonly said: number; readonly noted: number };
  readonly items: Readonly<Record<ItemId, string>>;
  // An amount in them is `{said}` or `{noted}`.
  readonly quotes: Readonly<Record<QuoteId, Quote>>;
  readonly pages: Readonly<Record<PageId, string>>;
  // Of a row in the price list.
  readonly row: (row: string) => string;
  readonly printed: {
    readonly offer: string;
    readonly offerFor: string;
    readonly prices: string;
    readonly pricesFor: string;
    readonly notes: string;
    readonly notesOf: string;
  };
  readonly findings: Readonly<Record<QuoteId, string>>;
  readonly kinds: {
    readonly wish: string;
    readonly limit: string;
    readonly question: string;
  };
  readonly reading: {
    readonly now: string;
    readonly waits: string;
    readonly stopped: string;
    readonly found: string;
    readonly progress: (done: string, all: string) => string;
  };
  readonly stop: string;
  readonly goOn: string;
  readonly silent: string;
  readonly found: string;
  readonly hearing: (at: string, end: string) => string;
  readonly lost: (from: string, to: string) => string;
  readonly lostNote: string;
  readonly again: string;
  readonly trying: string;
  readonly understood: string;
  readonly playMoment: (time: string) => string;
  readonly conflict: string;
  readonly use: (amount: string) => string;
  readonly decideFirst: string;
  readonly write: string;
  readonly writeNote: string;
  readonly handedOn: string;
  readonly heading: string;
  readonly sections: {
    readonly aim: string;
    readonly scope: string;
    readonly schedule: string;
    readonly price: string;
  };
  readonly statements: {
    readonly site: string;
    readonly siteShort: string;
    readonly phone: string;
    readonly launch: (date: string) => string;
    readonly launchLate: (date: string) => string;
    readonly pages: string;
    readonly connect: string;
    readonly photos: string;
    readonly photosOwn: string;
    readonly rounds: string;
    readonly language: string;
    readonly languageOut: string;
    readonly care: string;
    readonly careMissing: string;
    readonly deadline: (date: string) => string;
    readonly budget: (amount: string) => string;
    readonly valid: string;
  };
  readonly phases: Readonly<Record<PhaseId, string>>;
  readonly total: string;
  readonly why: Readonly<Record<PointId, string>>;
  readonly writing: string;
  readonly points: (count: string) => string;
  readonly noPoints: string;
  readonly confirm: string;
  readonly edit: string;
  readonly save: string;
  readonly cancel: string;
  readonly byHand: string;
  readonly ownText: string;
  readonly adjust: (section: string) => string;
  readonly wish: string;
  readonly unknownWish: string;
  readonly working: string;
  readonly wishes: Readonly<
    Record<
      WishId,
      { readonly label: string; readonly words: readonly string[] }
    >
  >;
  readonly places: Readonly<Record<PlaceId, string>>;
  readonly reasons: Readonly<Record<PlaceId, string>>;
  readonly fewer: string;
  readonly mismatch: string;
  readonly mismatchNote: string;
  readonly align: string;
  readonly versions: string;
  readonly first: string;
  readonly returned: (name: string) => string;
  readonly looking: (name: string) => string;
  readonly toLatest: string;
  readonly restore: string;
  readonly check: string;
  readonly back: string;
  readonly to: string;
  readonly file: string;
  readonly pointsLeft: string;
  readonly pointsNote: string;
  readonly allSettled: string;
  readonly send: (name: string) => string;
  readonly sendNote: string;
  readonly sent: string;
  readonly scripts: Readonly<Record<string, Script>>;
}

export const proposalTexts = defineTexts<ProposalTexts>({
  ja: {
    title: "提案書づくり",
    note: "3つの資料と打ち合わせの録音から提案書を作ります。すべての文から根拠をたどることができ、変更を加えると関連する箇所も連動して見直されます。",
    ask: "湯坂屋旅館様への提案書を作ってもらえますか？昨年の見積書、料金表、電話のメモ、それと打ち合わせの録音を送ります。",
    currency: "JPY",
    sign: "¥",
    studio: "青葉ウェブ制作室",
    customer: "湯坂屋旅館",
    contact: "佐伯 美咲 様",
    documents: {
      offer: { file: "湯坂屋旅館様_お見積書_2025.pdf", name: "昨年の見積書" },
      prices: { file: "料金表_2027.xlsx", name: "料金表" },
      notes: { file: "電話メモ_湯坂屋旅館.docx", name: "電話メモ" },
      recording: {
        file: "打ち合わせ録音_湯坂屋旅館.m4a",
        name: "打ち合わせ録音",
      },
    },
    prices: {
      build: 850000,
      booking: 500000,
      photos: 180000,
      language: 320000,
      care: 180000,
    },
    budgets: { said: 1800000, noted: 2200000 },
    items: {
      build: "サイト設計および制作（8ページ）",
      booking: "オンライン宿泊予約機能",
      photos: "現地写真撮影（1日）",
      language: "英語ページ制作",
      care: "公開後1年間の保守サポート",
    },
    quotes: {
      pages: {
        before:
          "制作範囲はトップ、客室、朝食、周辺案内、料金、お問い合わせ、交通案内、特定商取引法に基づく表記の",
        words: "計8ページの設計と制作",
        after: "といたします。",
      },
      deadline: {
        before: "工程通りに進めるため、",
        words: "原稿は着手から3週間以内にすべて",
        after: "ご支給ください。",
      },
      valid: {
        before: "本見積書の",
        words: "有効期限は発行日より30日間",
        after: "といたします。",
      },
      phone: {
        before: "帳場が一日中電話対応に追われている。",
        words: "予約の3件に2件は電話",
        after: "で、特に夜が多いとのこと。",
      },
      noted: {
        before: "佐伯さんの話では、宿側でサイト用に",
        words: "{noted}ほど",
        after: "予算を取ってあるらしい。",
      },
      book: {
        before: "一番やりたいのは、電話しなくても",
        words: "空いている部屋を見てその場で予約できる",
        after: "ようにすることなんです。",
      },
      season: {
        before: "みんなが宿を探し始める時期なので、",
        words: "5月の連休前には公開",
        after: "しておきたいんですよね。",
      },
      start: {
        before: "1月は立て込んでいるので、こちらとしては",
        words: "2月の頭から動き出せる",
        after: "と助かります。",
      },
      connect: {
        before: "部屋割りのカレンダーはもうあるので、二重入力にならないよう",
        words: "予約はそのカレンダーと連動",
        after: "させてほしいんです。",
      },
      budget: {
        before: "改めて相談したんですが、全部込みで",
        words: "出せるのは{said}が上限",
        after: "ということになりました。",
      },
      language: {
        before: "あと予算に余裕があれば、海外のお客さまも増えているので",
        words: "英語のページも一緒に",
        after: "作ってもらえると嬉しいですね。",
      },
      care: {
        before: "公開したあとも、更新や不具合があったときに",
        words: "1年間は決まった担当の方に相談できる",
        after: "ようになっていると安心です。",
      },
      photos: {
        before: "写真はどうでしょうね、かなり古いものもあるので",
        words: "使えるものがあるか一度確認",
        after: "してみます。",
      },
    },
    pages: {
      pages: "2ページ",
      deadline: "3ページ",
      valid: "4ページ",
      phone: "3行目",
      noted: "6行目",
    },
    row: (row) => `${row}行目`,
    printed: {
      offer: "Webサイトリニューアルのお見積り",
      offerFor: "湯坂屋旅館様 2025年11月12日",
      prices: "2027年 制作料金表",
      pricesFor: "税抜きの定額料金",
      notes: "佐伯さんとの電話メモ",
      notesOf: "2027年1月5日",
    },
    findings: {
      pages: "8ページの設計と制作",
      deadline: "原稿は着手から3週間以内に支給",
      valid: "見積りの有効期限は30日間",
      phone: "予約の3件に2件が電話経由",
      noted: "予算は{noted}ほど",
      book: "空室を確認してそのままオンライン予約",
      season: "5月の連休前に公開したい",
      start: "2月初旬から着手可能",
      connect: "既存の客室カレンダーと連動させる",
      budget: "予算の上限は{said}",
      language: "予算に余裕があれば英語ページも制作",
      care: "1年間は専任の担当者に相談したい",
      photos: "使える写真が手元にあるか",
    },
    kinds: { wish: "要望", limit: "条件", question: "未確認" },
    reading: {
      now: "確認中",
      waits: "待機中",
      stopped: "停止",
      found: "資料から分かったこと",
      progress: (done, all) => `${all}件中${done}件の資料を確認しました`,
    },
    stop: "止める",
    goOn: "続ける",
    silent: "この例の録音には音声が入っていません。",
    found: "打ち合わせで出た話",
    hearing: (at, end) => `聞き取り中（${end}のうち${at}）`,
    lost: (from, to) => `${from}から${to}まで聞き取れません`,
    lostNote:
      "公開後のサポートについての話題のようです。このまま進めると提案書にサポートが含まれません。",
    again: "もう一度聞き取る",
    trying: "聞き直し中",
    understood: "2回目で聞き取れました",
    playMoment: (time) => `${time}から再生`,
    conflict: "どちらの予算を基準にしますか？",
    use: (amount) => `${amount}で進める`,
    decideFirst: "提案内容が変わるため、先に予算を選んでください。",
    write: "提案書を作成する",
    writeNote: "まだ送信はされません。",
    handedOn: "作成へ進みました",
    heading: "Webサイトリニューアルのご提案",
    sections: {
      aim: "目的",
      scope: "制作内容",
      schedule: "スケジュール",
      price: "費用",
    },
    statements: {
      site: "湯坂屋旅館様のWebサイトを刷新し、お客さまが空室状況を見てその場でご予約いただけるようにいたします。",
      siteShort:
        "新しいWebサイトからお客さまご自身で客室を予約できるようにいたします。",
      phone: "現在はご予約の3件に2件をお電話で承っている状況です。",
      launch: (date) => `5月の連休前にあたる${date}に公開いたします。`,
      launchLate: (date) => `5月の連休明けにあたる${date}に公開いたします。`,
      pages: "昨年のご提案と同じ構成にて、全8ページの設計と制作を行います。",
      connect: "オンライン予約は現在お使いの客室カレンダーと連動いたします。",
      photos: "貴館にて丸1日の写真撮影を行います。",
      photosOwn:
        "お写真は旅館様にて印刷品質のものを20点以上ご用意いただきます。",
      rounds: "修正対応は2回まで含まれております。",
      language: "全ページとも英語ページを併せて制作いたします。",
      languageOut:
        "ご予算の上限を超えるため、英語ページの制作は含めておりません。",
      care: "公開後1年間、専任の担当者が更新や不具合に対応いたします。",
      careMissing: "公開後の保守サポートは現時点では含まれておりません。",
      deadline: (date) => `原稿は${date}までにすべてご支給ください。`,
      budget: (amount) =>
        `ご予算である${amount}の範囲内に収まる内容としております。`,
      valid: "本提案書の有効期限は30日間です。",
    },
    phases: {
      start: "着手",
      design: "デザイン確定",
      photos: "写真撮影",
      build: "ページ制作完了",
      launch: "公開",
    },
    total: "合計",
    why: {
      photos:
        "打ち合わせでは使える写真があるか未確定でした（19:36）。念のため1日分の撮影を見込んでいます。",
      rounds: "どの資料にも修正回数の記載がなかったため、仮に2回としています。",
      care: "録音の一部が聞き取れませんでした（17:02から17:48）。保守サポートの話のようですが、確認できないため外しています。",
    },
    writing: "提案書を作成しています",
    points: (count) => `要確認 ${count}件`,
    noPoints: "すべて確認済み",
    confirm: "確定する",
    edit: "編集",
    save: "保存",
    cancel: "キャンセル",
    byHand: "手入力で修正",
    ownText: "ご自身で書き換えた文です。",
    adjust: (section) => `${section}を調整`,
    wish: "どのように変更しますか？",
    unknownWish: "この例では次の3つの変更だけ試せます。",
    working: "ほかに影響する箇所を確認しています",
    wishes: {
      cheaper: { label: "費用を抑える", words: ["安", "抑え", "費用", "予算"] },
      march: {
        label: "3月開始にする",
        words: ["3月", "三月", "遅らせ", "開始"],
      },
      shorter: { label: "短くまとめる", words: ["短", "簡潔", "削"] },
    },
    places: {
      photos: "写真",
      photosPrice: "費用",
      photosDay: "撮影日",
      dates: "日程",
      launch: "公開日",
      deadline: "原稿期限",
      site: "目的",
      phone: "電話予約の現状",
    },
    reasons: {
      photos: "現地撮影の費用を省けます。",
      photosPrice: "撮影の除外にともない不要になります。",
      photosDay: "撮影を行わないため外れます。",
      dates: "工程全体が4週間後ろにずれます。",
      launch: "5月の連休前の公開をご希望でした（06:20）。",
      deadline: "着手から3週間後という条件は変わりません。",
      site: "同じ内容をより簡潔に伝えます。",
      phone: "先方ご自身が把握している内容のため省きます。",
    },
    fewer: "2文短くなります",
    mismatch: "内容の食い違い",
    mismatchNote:
      "この文を元のまま残したため、提案書のほかの箇所と合わなくなっています。",
    align: "内容に合わせて直す",
    versions: "履歴",
    first: "初稿",
    returned: (name) => `${name}から復元`,
    looking: (name) => `過去の版（${name}）`,
    toLatest: "現在の版に戻る",
    restore: "この版に戻す",
    check: "確認して送る",
    back: "提案書に戻る",
    to: "宛先",
    file: "添付ファイル",
    pointsLeft: "未確認の項目",
    pointsNote:
      "未確認の項目は、送付するファイル内で「要相談」と記載されます。",
    allSettled: "仮置きだった項目はすべて確認済みです。",
    send: (name) => `${name}へ提案書を送る`,
    sendNote: "PDFファイルとしてメールですぐに送信されます。",
    sent: "送信済み",
    scripts: {
      "湯坂屋旅館様への提案書を作ってもらえますか？昨年の見積書、料金表、電話のメモ、それと打ち合わせの録音を送ります。":
        {
          sends: [
            { name: "湯坂屋旅館様_お見積書_2025.pdf", bytes: 412000 },
            { name: "料金表_2027.xlsx", bytes: 38000 },
            { name: "電話メモ_湯坂屋旅館.docx", bytes: 21000 },
            { name: "打ち合わせ録音_湯坂屋旅館.m4a", bytes: 11200000 },
          ],
          text: "まず3つの資料に目を通してから、録音を聞きます。抜き出した要点は順番にご覧いただけます。",
          work: { kind: "material", isResult: true },
        },
      read: {
        text: "資料の確認が終わりました。続けて23分の録音を聞き、提案書に関わる点だけ書き出します。",
        work: { kind: "recording", goesOn: true },
      },
      decided: {
        steps: [
          {
            plan: "ご要望と料金表を照らし合わせています",
            result: "ご要望と料金表を照らし合わせました",
            ms: 1500,
          },
          {
            plan: "スケジュールを組み立てています",
            result: "スケジュールを組み立てました",
            detail: "5月の連休前の公開から逆算しました。",
            ms: 1300,
          },
        ],
        text: "提案書を作成します。文を押すと根拠になった箇所を確認できます。こちらで仮に補った箇所には印をつけています。",
        work: {
          kind: "proposal",
          goesOn: true,
          given: { budget: "{budget}", heard: "{heard}" },
        },
      },
      sent: {
        text: "{contact}へ**{sum}**の提案書を送信しました。お送りした版はこちらです。",
        file: { name: "湯坂屋旅館様_ご提案書.pdf", bytes: 186000 },
      },
    },
  },
  zh: {
    title: "项目方案",
    note: "把三份文档和一段会议录音整理成项目方案。每句话都能查到出处，修改一处会自动同步所有关联内容。",
    ask: "帮我写一份青溪小院的官网方案吧。这是去年的报价单、今年的价目表、我的电话记录，还有这次碰头会的录音。",
    currency: "CNY",
    sign: "¥",
    studio: "青石工作室",
    customer: "青溪小院",
    contact: "周雯",
    documents: {
      offer: { file: "青溪小院网站报价单_2025.pdf", name: "去年的报价单" },
      prices: { file: "2027服务价目表.xlsx", name: "价目表" },
      notes: { file: "电话沟通记录.docx", name: "电话记录" },
      recording: { file: "青溪小院碰头会录音.m4a", name: "会议录音" },
    },
    prices: {
      build: 19000,
      booking: 12000,
      photos: 4000,
      language: 6800,
      care: 3600,
    },
    budgets: { said: 40000, noted: 48000 },
    items: {
      build: "8 个页面设计与开发",
      booking: "在线订房功能",
      photos: "现场拍摄一天",
      language: "英文版页面",
      care: "一年日常维护",
    },
    quotes: {
      pages: {
        before: "本项目包含",
        words: " 8 个页面的设计与开发",
        after: "：首页、客房、早餐、周边、房价、联系方式、到店交通及法律声明。",
      },
      deadline: {
        before: "为保证整体进度，请于",
        words: "项目启动后三周内提供全部文案",
        after: "。",
      },
      valid: {
        before: "本报价自上述日期起",
        words: "有效期为 30 天",
        after: "。",
      },
      phone: {
        before: "前台成天都在接电话，",
        words: "三分之二的订房都是打电话来的",
        after: "，晚上尤其多。",
      },
      noted: {
        before: "周雯提到老板那边给做网站留了",
        words: "大概 {noted}",
        after: " 的预算。",
      },
      book: {
        before: "我们最看重的就是，",
        words: "客人能自己看哪间房空着，直接在网上订好",
        after: "，不用再专门打电话过来。",
      },
      season: {
        before: "最好能在",
        words: "五一旺季开始前上线",
        after: "，那会儿大家都在找房。",
      },
      start: {
        before: "我们这边的话，",
        words: "二月初就能配合启动",
        after: "，一月份店里太忙实在顾不上。",
      },
      connect: {
        before: "我们现在自己有一套房态日历，",
        words: "网上订房必须直接连这个日历",
        after: "，不然两边重复录太折腾了。",
      },
      budget: {
        before: "回去我们又商量了一下，",
        words: "全部打包最多只能出到 {said}",
        after: "，不能再超了。",
      },
      language: {
        before: "要是预算还有富余，",
        words: "最好把英文版页面也做了",
        after: "，这两年外国客人越来越多了。",
      },
      care: {
        before: "另外上线之后，",
        words: "希望能有专人负责一年的维护",
        after: "，平时改点内容或者出点小问题能随时找到人。",
      },
      photos: {
        before: "照片这块还真不好说，",
        words: "我得回去翻翻店里现有的照片",
        after: "，有些都是好几年前拍的了。",
      },
    },
    pages: {
      pages: "第 2 页",
      deadline: "第 3 页",
      valid: "第 4 页",
      phone: "第 3 行",
      noted: "第 6 行",
    },
    row: (row) => `第 ${row} 行`,
    printed: {
      offer: "新官网建设项目报价单",
      offerFor: "青溪小院，2025 年 11 月 12 日",
      prices: "2027 年度服务价目表",
      pricesFor: "固定报价，不含税",
      notes: "与周雯的通话记录",
      notesOf: "2027 年 1 月 5 日",
    },
    findings: {
      pages: "设计与开发 8 个页面",
      deadline: "启动后三周内交齐文案",
      valid: "报价有效期 30 天",
      phone: "三分之二的订房靠电话",
      noted: "预算约 {noted}",
      book: "客人可查空房并在线预订",
      season: "五一旺季前上线",
      start: "二月初启动项目",
      connect: "订房对接现有房态日历",
      budget: "总预算不超过 {said}",
      language: "预算有余则加做英文版",
      care: "上线后一年专人维护",
      photos: "现有照片够不够用？",
    },
    kinds: { wish: "需求", limit: "限制", question: "疑问" },
    reading: {
      now: "正在读取",
      waits: "尚未读取",
      stopped: "已停止",
      found: "文档要点",
      progress: (done, all) => `已读 ${done} 份，共 ${all} 份文档`,
    },
    stop: "停止",
    goOn: "继续",
    silent: "本示例中的录音没有声音。",
    found: "会议要点",
    hearing: (at, end) => `正在听录音，已听 ${at}，共 ${end}`,
    lost: (from, to) => `${from} 至 ${to} 未听清`,
    lostNote:
      "这段听起来是在聊上线后的日常维护。缺少这部分内容，方案里将暂时不含售后维护。",
    again: "重新识别",
    trying: "正在重新识别",
    understood: "二次识别已听清",
    playMoment: (time) => `从 ${time} 播放`,
    conflict: "预算以哪个为准？",
    use: (amount) => `采用 ${amount}`,
    decideFirst: "请先选定预算金额，方案内容取决于预算。",
    write: "生成方案",
    writeNote: "此时不会发送给客户。",
    handedOn: "已转交撰写",
    heading: "新官网建设方案",
    sections: {
      aim: "项目目标",
      scope: "服务内容",
      schedule: "时间安排",
      price: "费用明细",
    },
    statements: {
      site: "为青溪小院建设全新官网，方便客人查看空房并直接在线预订。",
      siteShort: "建设全新官网，支持客人直接在线订房。",
      phone: "目前店里三分之二的订房仍通过电话完成。",
      launch: (date) => `网站定于 ${date} 上线，赶在五一旺季开始之前。`,
      launchLate: (date) => `网站定于 ${date} 上线，届时五一旺季已经开始。`,
      pages: "设计与开发 8 个页面，页面构成与去年报价单一致。",
      connect: "在线订房功能直接对接贵方现有的房态日历。",
      photos: "包含一天民宿现场实景拍摄。",
      photosOwn: "由民宿自行提供至少 20 张高清实景照片。",
      rounds: "包含两轮修改。",
      language: "全部页面同步提供英文版。",
      languageOut: "受预算限制，本次不包含英文版页面。",
      care: "上线后一年内由专人负责内容更新与问题处理。",
      careMissing: "暂未包含上线后的维护支持。",
      deadline: (date) => `请于 ${date} 前提供全部文案。`,
      budget: (amount) => `总费用控制在 ${amount} 的预算以内。`,
      valid: "本方案报价有效期为 30 天。",
    },
    phases: {
      start: "项目启动",
      design: "设计定稿",
      photos: "现场拍摄",
      build: "开发完成",
      launch: "正式上线",
    },
    total: "合计",
    why: {
      photos:
        "会上还没确定店里有没有能用的照片（19:36），稳妥起见我先排了一天现场拍摄。",
      rounds: "现有资料里都没提包含几轮修改，我先按常规暂定了两轮。",
      care: "录音里有一段没听清（17:02 至 17:48），听着像在聊售后维护，这里就先没算进去。",
    },
    writing: "正在撰写方案",
    points: (count) => `${count} 项待确认`,
    noPoints: "已全部确认",
    confirm: "确认",
    edit: "编辑",
    save: "保存",
    cancel: "取消",
    byHand: "手动修改",
    ownText: "这句话为手动修改。",
    adjust: (section) => `调整${section}`,
    wish: "想怎么调整？",
    unknownWish: "本示例目前只支持以下三种调整：",
    working: "正在检查关联变动",
    wishes: {
      cheaper: {
        label: "便宜一点",
        words: ["便宜", "降", "省", "价格", "预算"],
      },
      march: {
        label: "三月再启动",
        words: ["三月", "3月", "推迟", "晚点", "延后"],
      },
      shorter: { label: "精简一点", words: ["短", "精简", "简短", "简洁"] },
    },
    places: {
      photos: "照片",
      photosPrice: "费用",
      photosDay: "现场拍摄",
      dates: "排期",
      launch: "上线时间",
      deadline: "文案截止",
      site: "项目目标",
      phone: "电话订房",
    },
    reasons: {
      photos: "省去一天现场拍摄。",
      photosPrice: "随拍摄项一并减去。",
      photosDay: "无需再安排拍摄日程。",
      dates: "整体排期顺延四周。",
      launch: "客户原本希望赶在五一前上线（06:20）。",
      deadline: "仍为启动后三周。",
      site: "意思不变，用词更简练。",
      phone: "客户自己清楚现状，不必多写。",
    },
    fewer: "精简了两句话",
    mismatch: "前后不一致",
    mismatchNote: "这句话保留了原样，但方案的其他部分已经变动。",
    align: "同步修改",
    versions: "历史版本",
    first: "初稿",
    returned: (name) => `已恢复：${name}`,
    looking: (name) => `较早版本：${name}`,
    toLatest: "回到当前版本",
    restore: "恢复",
    check: "核对并发送",
    back: "返回方案",
    to: "收件人",
    file: "文件",
    pointsLeft: "尚未确认",
    pointsNote: "未确认的内容会在文件中标为“待商定”。",
    allSettled: "智能体假定的内容已全部确认。",
    send: (name) => `把方案发给${name}`,
    sendNote: "立即以 PDF 邮件发出。",
    sent: "方案已发送",
    scripts: {
      "帮我写一份青溪小院的官网方案吧。这是去年的报价单、今年的价目表、我的电话记录，还有这次碰头会的录音。":
        {
          sends: [
            { name: "青溪小院网站报价单_2025.pdf", bytes: 412000 },
            { name: "2027服务价目表.xlsx", bytes: 38000 },
            { name: "电话沟通记录.docx", bytes: 21000 },
            { name: "青溪小院碰头会录音.m4a", bytes: 11200000 },
          ],
          text: "我先看这三份文档，再听会议录音。整理出来的要点可以边看边核对。",
          work: { kind: "material", isResult: true },
        },
      read: {
        text: "文档看完了。接下来听录音，一共 23 分钟，我只记和做方案有关的部分。",
        work: { kind: "recording", goesOn: true },
      },
      decided: {
        steps: [
          {
            plan: "对照价目表匹配客户需求",
            result: "已对照价目表匹配需求",
            ms: 1500,
          },
          {
            plan: "推算项目时间安排",
            result: "已排定项目时间表",
            detail: "按五一旺季前上线倒推排期。",
            ms: 1300,
          },
        ],
        text: "现在开始写方案。点击任一句子都能看到原文出处，我自行假定的地方也都标出来了。",
        work: {
          kind: "proposal",
          goesOn: true,
          given: { budget: "{budget}", heard: "{heard}" },
        },
      },
      sent: {
        text: "总价 **{sum}** 的方案已发给{contact}，发出的版本如下：",
        file: { name: "青溪小院官网建设方案.pdf", bytes: 186000 },
      },
    },
  },
  en: {
    title: "Proposal",
    note: "Three documents and a meeting recording turn into a client proposal. Every sentence traces back to its source, and any change updates everything it affects.",
    ask: "Can you draft a proposal for Harbor Lane Inn? Here’s last year’s quote, our price list, my call notes, and the meeting recording.",
    currency: "USD",
    sign: "$",
    studio: "Northlight Studio",
    customer: "Harbor Lane Inn",
    contact: "Clara Whitfield",
    documents: {
      offer: {
        file: "Harbor Lane Inn Quote 2025.pdf",
        name: "Last year’s quote",
      },
      prices: { file: "Price List 2027.xlsx", name: "Price list" },
      notes: { file: "Phone Call Notes.docx", name: "Call notes" },
      recording: { file: "Harbor Lane Inn Meeting.m4a", name: "Meeting" },
    },
    prices: {
      build: 9800,
      booking: 5400,
      photos: 1900,
      language: 3400,
      care: 1800,
    },
    budgets: { said: 20000, noted: 24000 },
    items: {
      build: "Design and build, 8 pages",
      booking: "Online booking",
      photos: "One-day photo shoot",
      language: "Spanish pages",
      care: "One year of support",
    },
    quotes: {
      pages: {
        before: "Scope covers the ",
        words: "design and build of 8 pages",
        after:
          ": home, rooms, breakfast, local area, rates, contact, directions, and legal notice.",
      },
      deadline: {
        before: "To stay on schedule, we need ",
        words: "all page copy three weeks after we start",
        after: ".",
      },
      valid: {
        before: "This quote is ",
        words: "valid for 30 days",
        after: " from the date above.",
      },
      phone: {
        before: "Front desk is tied up on the phone all day. ",
        words: "Two out of three bookings come in by phone",
        after: ", a lot of them in the evening.",
      },
      noted: {
        before: "Clara mentioned the owners set aside ",
        words: "around {noted}",
        after: " for the website.",
      },
      book: {
        before: "What we really want is for ",
        words: "guests to see which rooms are open and book right on the site",
        after: ", without having to call us.",
      },
      season: {
        before: "We really need it ",
        words: "live before the season starts in May",
        after: ", since that’s when everyone’s looking for rooms.",
      },
      start: {
        before: "On our end, ",
        words: "you could get started at the beginning of February",
        after: ", January is just too hectic.",
      },
      connect: {
        before: "We already keep a room calendar, and ",
        words: "online booking has to tie into that calendar",
        after: " so nobody’s entering bookings twice.",
      },
      budget: {
        before: "We talked it through again, and ",
        words: "{said} is the most we can spend",
        after: ", all in.",
      },
      language: {
        before: "And if there’s room left in the budget, ",
        words: "we’d love the pages in Spanish too",
        after: ", we’re welcoming more and more Spanish-speaking guests.",
      },
      care: {
        before: "Once it’s live, ",
        words: "we’d like one go-to person we can call for a year",
        after: " for updates or if anything breaks.",
      },
      photos: {
        before: "Photos, that’s a good question. ",
        words: "I’ll need to check what we actually have",
        after: ", some of ours are pretty dated.",
      },
    },
    pages: {
      pages: "Page 2",
      deadline: "Page 3",
      valid: "Page 4",
      phone: "Line 3",
      noted: "Line 6",
    },
    row: (row) => `Row ${row}`,
    printed: {
      offer: "Quote for a new website",
      offerFor: "Harbor Lane Inn, November 12, 2025",
      prices: "2027 Price List",
      pricesFor: "Flat rates, before tax",
      notes: "Call with Clara",
      notesOf: "January 5, 2027",
    },
    findings: {
      pages: "8 pages, design and build",
      deadline: "Page copy due three weeks after start",
      valid: "Quotes valid for 30 days",
      phone: "Two out of three bookings come by phone",
      noted: "Budget of around {noted}",
      book: "Guests check open rooms and book online",
      season: "Live before May",
      start: "Start in early February",
      connect: "Syncs with existing room calendar",
      budget: "{said} max",
      language: "Spanish pages if budget allows",
      care: "Dedicated support contact for one year",
      photos: "Do they have usable photos?",
    },
    kinds: { wish: "Wish", limit: "Limit", question: "Open" },
    reading: {
      now: "Reading",
      waits: "Waiting",
      stopped: "Stopped",
      found: "From the documents",
      progress: (done, all) => `${done} of ${all} documents read`,
    },
    stop: "Stop",
    goOn: "Continue",
    silent: "There is no audio track in this preview.",
    found: "From the meeting",
    hearing: (at, end) => `Listening, ${at} of ${end}`,
    lost: (from, to) => `Inaudible from ${from} to ${to}`,
    lostNote:
      "Sounds like a discussion about post-launch support. Without this part, support is left out of the proposal.",
    again: "Try again",
    trying: "Listening again",
    understood: "Cleared up on the second try",
    playMoment: (time) => `Play from ${time}`,
    conflict: "Which budget should we use?",
    use: (amount) => `Use ${amount}`,
    decideFirst: "Choose a budget first so the scope matches.",
    write: "Write proposal",
    writeNote: "Nothing gets sent yet.",
    handedOn: "Moved to draft",
    heading: "Proposal for a new website",
    sections: {
      aim: "Goal",
      scope: "Scope",
      schedule: "Schedule",
      price: "Pricing",
    },
    statements: {
      site: "Harbor Lane Inn will get a new website where guests can see open rooms and book right away.",
      siteShort: "Guests can book rooms directly on a new website.",
      phone:
        "Right now, two out of three bookings still come in over the phone.",
      launch: (date) =>
        `The new site launches on ${date}, ahead of the May season opener.`,
      launchLate: (date) =>
        `The new site launches on ${date}, after the May season has started.`,
      pages:
        "Design and development of 8 pages, matching the scope of last year’s quote.",
      connect:
        "Online booking connects directly to the room calendar you already use.",
      photos: "A one-day photo shoot on location at the inn.",
      photosOwn:
        "The inn provides at least 20 print-quality photos of its own.",
      rounds: "Includes two rounds of revisions.",
      language: "All pages are also delivered in Spanish.",
      languageOut:
        "Spanish pages are not included in order to stay within budget.",
      care: "Includes one year of dedicated support for updates and troubleshooting.",
      careMissing: "Post-launch support is not included yet.",
      deadline: (date) => `We’ll need all final page copy by ${date}.`,
      budget: (amount) => `The total stays within your ${amount} budget.`,
      valid: "This proposal is valid for 30 days.",
    },
    phases: {
      start: "Start",
      design: "Design approved",
      photos: "Photo shoot",
      build: "Pages finished",
      launch: "Launch",
    },
    total: "Total",
    why: {
      photos:
        "It stayed open in the meeting whether they have usable photos (19:36), so I included a photo shoot to be safe.",
      rounds: "None of your files mention revision rounds, so I assumed two.",
      care: "Part of the recording was inaudible (17:02 to 17:48). It seemed to cover post-launch support, so I left support out for now.",
    },
    writing: "Writing the proposal",
    points: (count) => `${count} to confirm`,
    noPoints: "All confirmed",
    confirm: "Confirm",
    edit: "Edit",
    save: "Save",
    cancel: "Cancel",
    byHand: "Edited by hand",
    ownText: "You wrote this sentence.",
    adjust: (section) => `Adjust ${section}`,
    wish: "What would you like to change?",
    unknownWish: "Try one of these three adjustments:",
    working: "Checking what else changes",
    wishes: {
      cheaper: {
        label: "Lower cost",
        words: ["cheap", "price", "cost", "less", "budget"],
      },
      march: {
        label: "Start in March",
        words: ["march", "later", "delay", "push", "start"],
      },
      shorter: {
        label: "Shorter",
        words: ["short", "brief", "trim", "concise"],
      },
    },
    places: {
      photos: "Photos",
      photosPrice: "Pricing",
      photosDay: "Photo shoot",
      dates: "Dates",
      launch: "Launch",
      deadline: "Page copy",
      site: "Goal",
      phone: "Phone bookings",
    },
    reasons: {
      photos: "Drops the photo shoot.",
      photosPrice: "Removed along with the photo shoot.",
      photosDay: "No longer needed.",
      dates: "Shifts every date back four weeks.",
      launch: "They asked to go live before May (06:20).",
      deadline: "Still due three weeks after start.",
      site: "Same point in fewer words.",
      phone: "They already know this.",
    },
    fewer: "Two sentences shorter",
    mismatch: "Out of sync",
    mismatchNote:
      "You kept this sentence as is, while related parts of the proposal changed.",
    align: "Update to match",
    versions: "Versions",
    first: "First draft",
    returned: (name) => `Restored: ${name}`,
    looking: (name) => `Earlier version: ${name}`,
    toLatest: "Back to current",
    restore: "Restore",
    check: "Review and send",
    back: "Back to proposal",
    to: "To",
    file: "File",
    pointsLeft: "Still unconfirmed",
    pointsNote: "Unconfirmed items are marked “to be confirmed” in the file.",
    allSettled: "Every assumption has been confirmed.",
    send: (name) => `Send proposal to ${name}`,
    sendNote: "Goes out right away by email as a PDF.",
    sent: "Proposal sent",
    scripts: {
      "Can you draft a proposal for Harbor Lane Inn? Here’s last year’s quote, our price list, my call notes, and the meeting recording.":
        {
          sends: [
            { name: "Harbor Lane Inn Quote 2025.pdf", bytes: 412000 },
            { name: "Price List 2027.xlsx", bytes: 38000 },
            { name: "Phone Call Notes.docx", bytes: 21000 },
            { name: "Harbor Lane Inn Meeting.m4a", bytes: 11200000 },
          ],
          text: "I’ll go through the three documents first, then listen to the recording. You can review findings as they come in.",
          work: { kind: "material", isResult: true },
        },
      read: {
        text: "Got what I need from the documents. Moving on to the 23-minute recording and pulling out just what matters for the proposal.",
        work: { kind: "recording", goesOn: true },
      },
      decided: {
        steps: [
          {
            plan: "Matching requirements against the price list",
            result: "Matched requirements against the price list",
            ms: 1500,
          },
          {
            plan: "Building the schedule",
            result: "Built the schedule",
            detail: "Counted back from the May season opening.",
            ms: 1300,
          },
        ],
        text: "Drafting the proposal now. Select any sentence to see its source. Anything I had to assume is flagged.",
        work: {
          kind: "proposal",
          goesOn: true,
          given: { budget: "{budget}", heard: "{heard}" },
        },
      },
      sent: {
        text: "The **{sum}** proposal is on its way to {contact}. Here’s the version that went out:",
        file: { name: "Harbor Lane Inn Proposal.pdf", bytes: 186000 },
      },
    },
  },
});
