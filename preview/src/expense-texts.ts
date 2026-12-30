import type { Script } from "./chat-script";
import { defineTexts } from "./define-texts";

export type ReceiptId = "train" | "hotel" | "taxi" | "app" | "lunch" | "locker";
export type ReceiptPlace = "shop" | "date" | "category" | "amount" | "claim";

// An amount in `readings` is a plain number.
export interface Ask {
  readonly why: string;
  readonly flag?: string;
  readonly readings?: readonly {
    readonly value: string;
    readonly note?: string;
    readonly source?: string;
    readonly fits?: boolean;
  }[];
}

export interface Receipt {
  readonly id: ReceiptId;
  readonly shape: "sheet" | "slip";
  // What is printed on it.
  readonly heading: string;
  readonly shop: string;
  readonly place: string;
  readonly printed: string;
  readonly time: string;
  readonly lines: readonly (readonly [name: string, amount: number])[];
  // Where the total printed is not the amount.
  readonly printedTotal?: number;
  readonly paid?: readonly [by: string, amount: number];
  readonly foot: string;
  // What the claim says.
  readonly date: string;
  readonly category: string;
  readonly amount: number;
  readonly asks?: Partial<Readonly<Record<ReceiptPlace, Ask>>>;
}

export interface ExpenseTexts {
  readonly title: string;
  readonly note: string;
  readonly ask: string;
  // Of the money, as ISO code.
  readonly currency: string;
  readonly sign: string;
  readonly labels: Readonly<Record<ReceiptPlace, string>>;
  readonly total: string;
  readonly claimed: string;
  readonly leftOut: string;
  // In the finished claim, in the place of the amount.
  readonly notIncluded: string;
  readonly receiptOf: (shop: string) => string;
  readonly overview: string;
  readonly receipts: readonly Receipt[];
  readonly sum: string;
  readonly handIn: (sum: string) => string;
  readonly handInNote: string;
  readonly handedIn: string;
  readonly scripts: Readonly<Record<string, Script>>;
}

export const expenseTexts = defineTexts<ExpenseTexts>({
  ja: {
    title: "経費精算",
    note: "領収書の写真6枚から精算書を作成します。人が見るのは判断が分かれる箇所だけです。",
    ask: "大阪出張の領収書です。精算書にまとめてもらえますか？",
    currency: "JPY",
    sign: "¥",
    labels: {
      shop: "支払先",
      date: "日付",
      category: "経費科目",
      amount: "金額",
      claim: "精算対象",
    },
    total: "合計",
    claimed: "対象にする",
    leftOut: "対象外にする",
    notIncluded: "対象外",
    receiptOf: (shop) => `${shop}の領収書`,
    overview: "精算書全体を見る",
    receipts: [
      {
        id: "train",
        shape: "sheet",
        heading: "ネット予約 ご利用票（領収書）",
        shop: "東海セントラル鉄道",
        place: "東京〜新大阪 往復",
        printed: "2026年12月16日",
        time: "07:05",
        lines: [
          ["往路（12月16日）", 14720],
          ["復路（12月17日）", 14720],
        ],
        foot: "ご利用ありがとうございました。",
        date: "12月16日",
        category: "旅費交通費",
        amount: 29440,
      },
      {
        id: "hotel",
        shape: "sheet",
        heading: "ご宿泊明細書（兼領収書）",
        shop: "ホテル淀屋橋プラザ",
        place: "大阪市中央区北浜",
        printed: "2026年12月17日",
        time: "09:12",
        lines: [
          ["ご宿泊料（1泊）", 13800],
          ["宿泊税", 200],
        ],
        foot: "またのお越しを心よりお待ち申し上げております。",
        date: "12月17日",
        category: "宿泊費",
        amount: 14000,
        asks: {
          amount: {
            flag: "上限超過",
            why: "大阪エリアの宿泊上限は1泊12,000円です。2,000円超過しています。",
            readings: [
              { value: "12000", note: "上限額で申請する" },
              { value: "14000", note: "実費で申請する（上長承認）" },
            ],
          },
        },
      },
      {
        id: "taxi",
        shape: "slip",
        heading: "タクシー領収書",
        shop: "浪速キャブ",
        place: "車両番号 418",
        printed: "2026/12/16",
        time: "18:42",
        lines: [["乗車料金", 2450]],
        foot: "毎度ご乗車ありがとうございます。",
        date: "12月16日",
        category: "旅費交通費",
        amount: 2450,
      },
      {
        id: "app",
        shape: "sheet",
        heading: "配車アプリ ご利用明細",
        shop: "浪速キャブ",
        place: "アプリ配車",
        printed: "2026年12月16日",
        time: "18:42",
        lines: [["乗車料金", 2450]],
        foot: "法人カードで決済済み",
        date: "12月16日",
        category: "旅費交通費",
        amount: 2450,
        asks: {
          claim: {
            flag: "重複の疑い",
            why: "浪速キャブの紙の領収書と日時・金額が同じです。",
            readings: [
              { value: "対象外にする", note: "紙の領収書で精算する" },
              { value: "対象にする", note: "別の乗車として両方精算する" },
            ],
          },
        },
      },
      {
        id: "lunch",
        shape: "slip",
        heading: "領収書",
        shop: "洋食レストラン 欅",
        place: "大阪市北区中之島",
        printed: "2026/12/17",
        time: "12:38",
        lines: [
          ["日替わりランチ ×2", 2800],
          ["ブレンドコーヒー ×2", 1080],
        ],
        printedTotal: 3380,
        paid: ["クレジット", 3880],
        foot: "ご来店ありがとうございました。",
        date: "12月17日",
        category: "接待交際費",
        amount: 3880,
        asks: {
          category: {
            why: "2名分の昼食です。直前に予定表へ取引先との打ち合わせが入っています。",
            readings: [
              { value: "接待交際費", note: "先方（渡辺 真由美 様）との会食" },
              { value: "会議費", note: "社内メンバーとの昼食" },
            ],
          },
          amount: {
            flag: "不一致",
            why: "レシートの合計欄とカード支払額が一致しません。明細の合計はカード支払額と同じ3,880円です。",
            readings: [
              { value: "3880", note: "カード支払（明細と一致）", fits: true },
              { value: "3380", note: "レシートの合計欄" },
            ],
          },
        },
      },
      {
        id: "locker",
        shape: "slip",
        heading: "ロッカー利用明細",
        shop: "新大阪駅ロッカーサービス",
        place: "中央コンコース",
        printed: "2026/12/17",
        time: "08:20",
        lines: [["大型ロッカー（1日）", 800]],
        foot: "お取り出しまで大切に保管してください。",
        date: "12月17日",
        category: "雑費",
        amount: 800,
      },
    ],
    sum: "合計金額",
    handIn: (sum) => `${sum}で申請する`,
    handInNote: "承認者の山本 裕子さんに送信されます。",
    handedIn: "申請済み",
    scripts: {
      "大阪出張の領収書です。精算書にまとめてもらえますか？": {
        sends: [
          { name: "IMG_2208.jpg", bytes: 2310000 },
          { name: "IMG_2209.jpg", bytes: 1980000 },
          { name: "IMG_2210.jpg", bytes: 2140000 },
          { name: "ride-receipt.pdf", bytes: 86000 },
          { name: "IMG_2212.jpg", bytes: 2270000 },
          { name: "IMG_2214.jpg", bytes: 1640000 },
        ],
        steps: [
          {
            plan: "6件の領収書を読み取り中",
            result: "6件中5件を読み取り完了",
            detail:
              "IMG_2214.jpg はレシートの上半分しか写っておらず、合計金額がありません。",
            ms: 2600,
            failed: true,
          },
          {
            plan: "出張予定および法人カード明細と照合中",
            result: "出張予定および法人カード明細と照合完了",
            ms: 1500,
          },
        ],
        text: "5件は入力できましたが、**IMG_2214.jpg** はレシートの下半分が切れていて合計金額がありません。全体が写った写真を送ってもらえますか？それとも今回は精算から外しますか？",
        next: ["全体が写った写真を送ります", "その1枚は外してください"],
      },
      全体が写った写真を送ります: {
        sends: [{ name: "IMG_2231.jpg", bytes: 2050000 }],
        steps: [
          {
            plan: "新しい画像を読み取り中",
            result: "新しい画像を読み取り完了",
            ms: 1300,
          },
          {
            plan: "出張旅費規程と照合中",
            result: "出張旅費規程との照合完了",
            ms: 1400,
          },
        ],
        text: "全体が確認できました、駅のコインロッカー代ですね。6件すべて入力しました。4箇所だけ確認をお願いします。",
        work: { kind: "expenses" },
      },
      その1枚は外してください: {
        steps: [
          {
            plan: "出張旅費規程と照合中",
            result: "出張旅費規程との照合完了",
            ms: 1400,
          },
        ],
        text: "承知しました、その1枚は除外して残り5件を入力しました。4箇所だけ確認をお願いします。",
        work: { kind: "expenses", without: ["locker"] },
      },
      submitted: {
        steps: [
          { plan: "経費精算を申請中", result: "経費精算の申請完了", ms: 1300 },
        ],
        text: "**{sum}**で山本 裕子さんに申請を出しました。通常2営業日ほどで承認され、翌月の給与とあわせて振り込まれます。",
        next: ["タクシーは私用だったので、やっぱり外してください"],
      },
      "タクシーは私用だったので、やっぱり外してください": {
        text: "山本さんはまだ開封していないので間に合います。いまの申請を取り下げて、タクシー代を除いた内容で出し直しましょうか。",
        approval: {
          request: "申請を取り下げ、タクシー代を除いて再申請しますか？",
          facts: [
            ["取り下げ額", "{sum}"],
            ["再申請額", "{withoutTaxi}"],
            ["承認者", "山本 裕子"],
          ],
          allow: "{withoutTaxi}で再申請",
          refuse: "このままにする",
          allowed: "再申請しました",
          refused: "変更しませんでした",
          then: {
            steps: [
              {
                plan: "申請を差し替え中",
                result: "申請の差し替え完了",
                ms: 1300,
              },
            ],
            text: "差し替えました。山本さんの画面には、新しい**{withoutTaxi}**の申請だけが表示されています。",
          },
          instead: {
            text: "承知しました。**{sum}**のまま変更せずにおきます。",
          },
        },
      },
    },
  },
  zh: {
    title: "差旅报销",
    note: "拍下 6 张票据即可生成报销单，只需确认Agent 拿不准的几处。",
    ask: "这是杭州出差的票据，帮我整理一下报销单吧",
    currency: "CNY",
    sign: "¥",
    labels: {
      shop: "商户",
      date: "日期",
      category: "类别",
      amount: "金额",
      claim: "报销",
    },
    total: "合计",
    claimed: "计入",
    leftOut: "不计入",
    notIncluded: "未计入",
    receiptOf: (shop) => `${shop}票据`,
    overview: "查看报销单",
    receipts: [
      {
        id: "train",
        shape: "sheet",
        heading: "电子客票凭证",
        shop: "澜江快铁",
        place: "上海至杭州，往返",
        printed: "2026年12月16日",
        time: "07:05",
        lines: [
          ["去程，12月16日", 86],
          ["返程，12月17日", 86],
        ],
        foot: "祝您旅途愉快",
        date: "12月16日",
        category: "交通费",
        amount: 172,
      },
      {
        id: "hotel",
        shape: "sheet",
        heading: "住宿结算单",
        shop: "澄园酒店",
        place: "杭州市西湖区",
        printed: "2026年12月17日",
        time: "09:12",
        lines: [
          ["房费（1晚）", 520],
          ["服务费及税费", 48],
        ],
        foot: "期待您的再次光临",
        date: "12月17日",
        category: "住宿费",
        amount: 568,
        asks: {
          amount: {
            flag: "超标",
            why: "杭州住宿标准为每晚 500 元，这笔超了 68 元。",
            readings: [
              { value: "500", note: "按标准上限报销" },
              { value: "568", note: "全额提报，由主管审批" },
            ],
          },
        },
      },
      {
        id: "taxi",
        shape: "slip",
        heading: "出租车发票",
        shop: "青途出租",
        place: "418 号车",
        printed: "2026-12-16",
        time: "18:42",
        lines: [["车费", 38.5]],
        foot: "欢迎再次乘坐",
        date: "12月16日",
        category: "交通费",
        amount: 38.5,
      },
      {
        id: "app",
        shape: "sheet",
        heading: "行程电子凭证",
        shop: "青途出租",
        place: "软件叫车订单",
        printed: "2026年12月16日",
        time: "18:42",
        lines: [["车费", 38.5]],
        foot: "已通过公务卡支付",
        date: "12月16日",
        category: "交通费",
        amount: 38.5,
        asks: {
          claim: {
            flag: "重复",
            why: "和青途出租那张纸质发票是同一趟车，时间和车费都相同。",
            readings: [
              { value: "不计入", note: "保留纸质发票" },
              { value: "计入", note: "确实坐了两趟" },
            ],
          },
        },
      },
      {
        id: "lunch",
        shape: "slip",
        heading: "消费小票",
        shop: "街角小馆",
        place: "杭州市延安路",
        printed: "2026-12-17",
        time: "12:38",
        lines: [
          ["午市套餐 x2", 92],
          ["美式咖啡 x2", 36],
        ],
        printedTotal: 123,
        paid: ["刷卡", 128],
        foot: "谢谢惠顾",
        date: "12月17日",
        category: "业务招待",
        amount: 128,
        asks: {
          category: {
            why: "双人午餐，日程显示餐前刚和客户开完会。",
            readings: [
              { value: "业务招待", note: "招待客户沈嘉怡" },
              { value: "差旅餐费", note: "与同事用餐" },
            ],
          },
          amount: {
            flag: "不一致",
            why: "小票合计行与刷卡金额不一致。明细相加为 128 元，与刷卡金额一致。",
            readings: [
              { value: "128", note: "刷卡金额（与明细一致）", fits: true },
              { value: "123", note: "小票合计行" },
            ],
          },
        },
      },
      {
        id: "locker",
        shape: "slip",
        heading: "寄存凭条",
        shop: "站前云柜",
        place: "候车层寄存处",
        printed: "2026-12-17",
        time: "08:20",
        lines: [["大号格口（1天）", 20]],
        foot: "取件前请妥善保管",
        date: "12月17日",
        category: "其他",
        amount: 20,
      },
    ],
    sum: "合计",
    handIn: (sum) => `提交 ${sum}`,
    handInNote: "将提交给赵雯审批。",
    handedIn: "已提交",
    scripts: {
      "这是杭州出差的票据，帮我整理一下报销单吧": {
        sends: [
          { name: "IMG_2208.jpg", bytes: 2310000 },
          { name: "IMG_2209.jpg", bytes: 1980000 },
          { name: "IMG_2210.jpg", bytes: 2140000 },
          { name: "ride-receipt.pdf", bytes: 86000 },
          { name: "IMG_2212.jpg", bytes: 2270000 },
          { name: "IMG_2214.jpg", bytes: 1640000 },
        ],
        steps: [
          {
            plan: "正在识别 6 张票据",
            result: "已识别 6 张票据中的 5 张",
            detail: "IMG_2214.jpg 只拍到了小票上半部分，缺少合计金额。",
            ms: 2600,
            failed: true,
          },
          {
            plan: "正在核对出差行程与公务卡账单",
            result: "已核对出差行程与公务卡账单",
            ms: 1500,
          },
        ],
        text: "已经录好 5 张票据了。**IMG_2214.jpg** 下半部分没拍进去，缺少合计金额。方便拍一张完整的小票吗，还是这张先不算？",
        next: ["这是完整小票的照片", "那张先不算了"],
      },
      这是完整小票的照片: {
        sends: [{ name: "IMG_2231.jpg", bytes: 2050000 }],
        steps: [
          { plan: "正在识别新照片", result: "已识别新照片", ms: 1300 },
          {
            plan: "正在对照差旅制度校验报销单",
            result: "已对照差旅制度校验报销单",
            ms: 1400,
          },
        ],
        text: "这张拍全了，是车站的行李寄存费。6 张票据都填好了，有 4 处需要你确认。",
        work: { kind: "expenses" },
      },
      那张先不算了: {
        steps: [
          {
            plan: "正在对照差旅制度校验报销单",
            result: "已对照差旅制度校验报销单",
            ms: 1400,
          },
        ],
        text: "好，这张已剔除。其余 5 张都填好了，有 4 处需要你确认。",
        work: { kind: "expenses", without: ["locker"] },
      },
      submitted: {
        steps: [{ plan: "正在提交报销单", result: "已提交报销单", ms: 1300 }],
        text: "**{sum}** 的报销单已转交赵雯审批。她通常两个工作日内处理完，款项会随下月工资发放。",
        next: ["打车那笔其实是私事，帮我撤掉吧"],
      },
      "打车那笔其实是私事，帮我撤掉吧": {
        text: "没问题，赵雯还没打开审批。我可以先撤回原单，去掉出租车费后重新提交。",
        approval: {
          request: "撤回报销单，去掉出租车费后重新提交？",
          facts: [
            ["撤回金额", "{sum}"],
            ["重新提交", "{withoutTaxi}"],
            ["审批人", "赵雯"],
          ],
          allow: "重新提交 {withoutTaxi}",
          refuse: "保持原样",
          allowed: "已重新提交",
          refused: "未作改动",
          then: {
            steps: [
              { plan: "正在替换报销单", result: "已替换报销单", ms: 1300 },
            ],
            text: "处理好了，赵雯那边现在只会看到 **{withoutTaxi}** 的新报销单。",
          },
          instead: { text: "好的，**{sum}** 的报销单保持不变。" },
        },
      },
    },
  },
  en: {
    title: "Expense report",
    note: "Turn six receipt photos into a finished expense report. You only step in where the agent isn't sure.",
    ask: "Here are my receipts from the Chicago trip. Can you put the expense report together?",
    currency: "USD",
    sign: "$",
    labels: {
      shop: "Merchant",
      date: "Date",
      category: "Category",
      amount: "Amount",
      claim: "Claim",
    },
    total: "Total",
    claimed: "Include",
    leftOut: "Leave out",
    notIncluded: "Not included",
    receiptOf: (shop) => `Receipt from ${shop}`,
    overview: "View full report",
    receipts: [
      {
        id: "train",
        shape: "sheet",
        heading: "E-ticket receipt",
        shop: "Lakeshore Rail",
        place: "Milwaukee to Chicago, round trip",
        printed: "Dec 16, 2026",
        time: "7:05 AM",
        lines: [
          ["Outbound, Dec 16", 25],
          ["Return, Dec 17", 25],
        ],
        foot: "Thank you for riding with us.",
        date: "Dec 16",
        category: "Transportation",
        amount: 50,
      },
      {
        id: "hotel",
        shape: "sheet",
        heading: "Guest folio",
        shop: "Hotel Marlow",
        place: "West Loop, Chicago",
        printed: "Dec 17, 2026",
        time: "9:12 AM",
        lines: [
          ["Room, 1 night", 184],
          ["Hotel tax", 32],
        ],
        foot: "We look forward to welcoming you back.",
        date: "Dec 17",
        category: "Lodging",
        amount: 216,
        asks: {
          amount: {
            flag: "Over limit",
            why: "Chicago lodging is capped at $200 a night, so this is $16 over.",
            readings: [
              { value: "200", note: "Claim up to cap" },
              { value: "216", note: "Claim full amount for manager review" },
            ],
          },
        },
      },
      {
        id: "taxi",
        shape: "slip",
        heading: "Taxi receipt",
        shop: "Windy Cab",
        place: "Cab 418",
        printed: "12/16/2026",
        time: "6:42 PM",
        lines: [["Metered fare", 23.5]],
        foot: "Have a safe evening.",
        date: "Dec 16",
        category: "Transportation",
        amount: 23.5,
      },
      {
        id: "app",
        shape: "sheet",
        heading: "Ride receipt",
        shop: "Windy Cab",
        place: "Booked in app",
        printed: "Dec 16, 2026",
        time: "6:42 PM",
        lines: [["Metered fare", 23.5]],
        foot: "Charged to corporate card.",
        date: "Dec 16",
        category: "Transportation",
        amount: 23.5,
        asks: {
          claim: {
            flag: "Duplicate",
            why: "Matches the paper slip from Windy Cab at the same time for the same fare.",
            readings: [
              { value: "Leave out", note: "Keep the paper receipt" },
              { value: "Include", note: "These were two separate rides" },
            ],
          },
        },
      },
      {
        id: "lunch",
        shape: "slip",
        heading: "Receipt",
        shop: "Corner Bistro",
        place: "Randolph St, Chicago",
        printed: "12/17/2026",
        time: "12:38 PM",
        lines: [
          ["Lunch special x2", 34],
          ["Coffee x2", 8.8],
        ],
        printedTotal: 42.3,
        paid: ["Credit card", 42.8],
        foot: "Thank you!",
        date: "Dec 17",
        category: "Client meal",
        amount: 42.8,
        asks: {
          category: {
            why: "Lunch for two right after the client meeting on your calendar.",
            readings: [
              { value: "Client meal", note: "With Priya Shah" },
              { value: "Travel meal", note: "With a coworker" },
            ],
          },
          amount: {
            flag: "Conflict",
            why: "The total line and the card payment on the receipt don't match. The line items add up to $42.80, matching the card payment.",
            readings: [
              {
                value: "42.8",
                note: "Card payment (matches items)",
                fits: true,
              },
              { value: "42.3", note: "Receipt total line" },
            ],
          },
        },
      },
      {
        id: "locker",
        shape: "slip",
        heading: "Baggage storage",
        shop: "Union Lockers",
        place: "Concourse level",
        printed: "12/17/2026",
        time: "8:20 AM",
        lines: [["Large locker, 1 day", 12]],
        foot: "Keep ticket for pickup.",
        date: "Dec 17",
        category: "Other",
        amount: 12,
      },
    ],
    sum: "Total",
    handIn: (sum) => `Submit ${sum}`,
    handInNote: "Routes to Dana Whitfield for approval.",
    handedIn: "Submitted",
    scripts: {
      "Here are my receipts from the Chicago trip. Can you put the expense report together?":
        {
          sends: [
            { name: "IMG_2208.jpg", bytes: 2310000 },
            { name: "IMG_2209.jpg", bytes: 1980000 },
            { name: "IMG_2210.jpg", bytes: 2140000 },
            { name: "ride-receipt.pdf", bytes: 86000 },
            { name: "IMG_2212.jpg", bytes: 2270000 },
            { name: "IMG_2214.jpg", bytes: 1640000 },
          ],
          steps: [
            {
              plan: "Reading 6 receipts",
              result: "Read 5 of 6 receipts",
              detail:
                "IMG_2214.jpg shows only the upper half of the receipt, so the total is missing.",
              ms: 2600,
              failed: true,
            },
            {
              plan: "Matching receipts to trip dates and card charges",
              result: "Matched receipts to trip dates and card charges",
              ms: 1500,
            },
          ],
          text: "I got through five of them, but on **IMG_2214.jpg** the lower half of the receipt is cut off and the total is missing. Want to send a photo of the whole receipt, or leave it off this time?",
          next: ["Here's a photo of the whole receipt", "Leave that one off"],
        },
      "Here's a photo of the whole receipt": {
        sends: [{ name: "IMG_2231.jpg", bytes: 2050000 }],
        steps: [
          {
            plan: "Reading the new photo",
            result: "Read the new photo",
            ms: 1300,
          },
          {
            plan: "Checking travel policy limits",
            result: "Checked travel policy limits",
            ms: 1400,
          },
        ],
        text: "It's all there now, a day locker at Union Station. All six receipts are entered, with four items for you to check.",
        work: { kind: "expenses" },
      },
      "Leave that one off": {
        steps: [
          {
            plan: "Checking travel policy limits",
            result: "Checked travel policy limits",
            ms: 1400,
          },
        ],
        text: "Left it off. The other five receipts are entered, with four items for you to check.",
        work: { kind: "expenses", without: ["locker"] },
      },
      submitted: {
        steps: [
          {
            plan: "Submitting expense report",
            result: "Submitted expense report",
            ms: 1300,
          },
        ],
        text: "Your report for **{sum}** is with Dana Whitfield. She usually approves within two business days, and reimbursement lands on your next paycheck.",
        next: ["Actually, the cab was a personal ride, please take it off"],
      },
      "Actually, the cab was a personal ride, please take it off": {
        text: "No problem, Dana hasn't reviewed it yet. I can recall the report and resubmit without the cab.",
        approval: {
          request: "Recall the report and resubmit without the cab?",
          facts: [
            ["Recalled total", "{sum}"],
            ["New total", "{withoutTaxi}"],
            ["Approver", "Dana Whitfield"],
          ],
          allow: "Resubmit {withoutTaxi}",
          refuse: "Keep as is",
          allowed: "Resubmitted",
          refused: "Unchanged",
          then: {
            steps: [
              {
                plan: "Replacing expense report",
                result: "Replaced expense report",
                ms: 1300,
              },
            ],
            text: "All set. Dana now only has the updated report for **{withoutTaxi}**.",
          },
          instead: { text: "Got it, leaving the report at **{sum}**." },
        },
      },
    },
  },
});
