import type { PaymentMethodKind } from "../../registry/ui/payment-order";
import type { Script } from "./chat-script";
import { defineTexts } from "./define-texts";
import type {
  ColourId,
  CriterionId,
  GoodsId,
  PlaceId,
  PriceParts,
  ShopId,
  ShopPrice,
} from "./shopping-goods";

interface Row {
  readonly label: string;
  // What is missing was not given by the maker.
  readonly values: Readonly<Partial<Record<GoodsId, string>>>;
}

interface AlikeRow {
  readonly label: string;
  readonly value: string;
}

export interface ShoppingTexts {
  readonly title: string;
  readonly note: string;
  readonly ask: string;
  // Of the money, as ISO code.
  readonly currency: string;
  readonly sign: string;
  readonly limit: number;
  // The least by which a shop changes a price.
  readonly step: number;
  readonly goods: Readonly<
    Record<
      GoodsId,
      {
        readonly name: string;
        readonly kind: string;
        readonly reason: string;
        readonly drawback: string;
      }
    >
  >;
  readonly criteria: Readonly<Record<CriterionId, string>>;
  readonly leads: Readonly<
    Record<CriterionId | "none" | "several", (name: string) => string>
  >;
  readonly choice: string;
  readonly noise: (decibels: number) => string;
  readonly searching: (done: number, all: number) => string;
  readonly searched: (all: number) => string;
  readonly compare: string;
  readonly rows: {
    readonly noise: { readonly label: string };
    readonly time: Row;
    readonly width: Row;
    readonly weight: Row;
    readonly reviews: Row;
    readonly grind: AlikeRow;
    readonly warranty: AlikeRow;
    readonly returns: AlikeRow;
  };
  readonly shops: Readonly<Record<ShopId, string>>;
  readonly offers: Readonly<
    Record<GoodsId, Readonly<Record<ShopId, ShopPrice>>>
  >;
  readonly parts: PriceParts;
  readonly free: string;
  readonly prices: (name: string) => string;
  readonly arrives: (day: string) => string;
  readonly history: (low: string, high: string) => string;
  readonly historyLabel: string;
  readonly take: (name: string) => string;
  readonly taken: string;
  readonly colour: string;
  readonly colours: Readonly<Record<ColourId, string>>;
  readonly quantity: string;
  readonly pieces: (count: number) => string;
  readonly sendTo: string;
  readonly places: Readonly<
    Record<
      Exclude<PlaceId, "other">,
      { readonly name: string; readonly address: string }
    >
  > & { readonly other: { readonly name: string } };
  readonly street: string;
  readonly city: string;
  readonly arrival: string;
  readonly payWith: string;
  readonly card: { readonly name: string; readonly note: string };
  readonly pays: readonly PaymentMethodKind[];
  readonly pointsLater: (amount: string) => string;
  readonly buy: (name: string, shop: string, sum: string) => string;
  readonly needsAddress: string;
  readonly gone: (colour: string, shop: string) => string;
  readonly goneNote: string;
  readonly takeColour: (colour: string) => string;
  readonly takeShop: (shop: string, more: string) => string;
  readonly bought: string;
  readonly order: string;
  readonly number: string;
  readonly numbers: Readonly<Record<ShopId, string>>;
  readonly track: string;
  readonly trackSteps: Readonly<
    Record<"ordered" | "packed" | "way" | "there", string>
  >;
  readonly changeUntil: (time: string) => string;
  readonly changeColour: string;
  readonly changeTo: (colour: string) => string;
  readonly cancel: string;
  readonly cancelTitle: string;
  readonly cancelBody: (name: string, sum: string) => string;
  // Beside `keep` in a dialog, with little room on a phone.
  readonly cancelYes: string;
  readonly cancelled: (sum: string) => string;
  readonly keep: string;
  readonly newPlace: string;
  readonly redirectNote: string;
  readonly redirect: (place: string) => string;
  readonly redirected: string;
  readonly marks: string;
  readonly scripts: Readonly<Record<string, Script>>;
}

export const shoppingTexts = defineTexts<ShoppingTexts>({
  ja: {
    title: "買い物",
    note: "エージェントがプレゼントを探して3つ比べ、確認のうえで注文します。重視する条件を選ぶと候補の順が入れ替わります。",
    ask: "土曜が妹の美咲の誕生日なので、コーヒーミルを贈りたいです。15,000円までで金曜までに届くものを探して、注文してもらえますか？",
    currency: "JPY",
    sign: "¥",
    limit: 15000,
    step: 100,
    goods: {
      compact: {
        name: "コノハ 小型ミル",
        kind: "電動、コニカル刃",
        reason: "ボタンを押すだけで挽けて、音も短時間で済みます。",
        drawback: "3つの中では一番値段が張ります。",
      },
      hand: {
        name: "ケヤキ 手挽きミル",
        kind: "手回し、ステンレス刃",
        reason: "カップを混ぜるくらいの静かさで、朝でも音が気になりません。",
        drawback: "手で90秒ほど回す必要があり、レビューも14件しかありません。",
      },
      basic: {
        name: "ヒナタ 電動ミル",
        kind: "電動、フラット刃",
        reason: "一番手頃な価格でしっかり挽けて、到着も最短です。",
        drawback: "動作音が大きく、メーカーの重量表記がありません。",
      },
    },
    criteria: {
      quiet: "静かさ",
      price: "安さ",
      easy: "手軽さ",
      soon: "届く早さ",
    },
    leads: {
      none: (name) => `伺った条件には${name}が一番合っています。`,
      quiet: (name) => `静かさを優先するなら、${name}が先頭になります。`,
      price: (name) => `価格の安さを優先するなら、${name}が先頭になります。`,
      easy: (name) => `手軽さを優先するなら、${name}が先頭になります。`,
      soon: (name) => `届く早さを優先するなら、${name}が先頭になります。`,
      several: (name) => `選んだ条件を合わせると、${name}が先頭になります。`,
    },
    choice: "コーヒーミル",
    noise: (decibels) => `${decibels}dB`,
    searching: (done, all) =>
      `${all}店舗のうち${done}店舗を調べました。見つかった分から先に確認できます。`,
    searched: (all) => `${all}店舗を調べました。広告枠は除いています。`,
    compare: "3つを詳しく比べる",
    rows: {
      noise: { label: "動作音" },
      time: {
        label: "2杯分の時間",
        values: { compact: "20秒", hand: "90秒", basic: "15秒" },
      },
      width: {
        label: "幅",
        values: { compact: "12cm", hand: "5.5cm", basic: "16cm" },
      },
      weight: { label: "重さ", values: { compact: "1.4kg", hand: "550g" } },
      reviews: {
        label: "レビュー数",
        values: { compact: "2,140件", hand: "14件", basic: "860件" },
      },
      grind: { label: "挽き目", value: "極細挽きから粗挽きまで調整可" },
      warranty: { label: "保証", value: "2年" },
      returns: { label: "返品", value: "30日以内は無料" },
    },
    shops: { s1: "豆屋コバコ", s2: "暮らしマート", s3: "ホーム日和" },
    offers: {
      compact: {
        s1: { price: 13800, shipping: 0, tax: 0, coupon: 0, points: 700 },
        s2: { price: 13400, shipping: 600, tax: 0, coupon: 0, points: 400 },
        s3: { price: 14200, shipping: 0, tax: 0, coupon: 0, points: 850 },
      },
      hand: {
        s1: { price: 10800, shipping: 0, tax: 0, coupon: 0, points: 500 },
        s2: { price: 10400, shipping: 600, tax: 0, coupon: 0, points: 300 },
        s3: { price: 11200, shipping: 0, tax: 0, coupon: 0, points: 700 },
      },
      basic: {
        s1: { price: 7800, shipping: 600, tax: 0, coupon: 0, points: 400 },
        s2: { price: 8200, shipping: 0, tax: 0, coupon: 0, points: 500 },
        s3: { price: 8500, shipping: 0, tax: 0, coupon: 0, points: 600 },
      },
    },
    parts: {
      shipping: "送料",
      tax: "消費税",
      coupon: "クーポン",
      points: "ポイント",
    },
    free: "無料",
    prices: (name) => `${name}の3店舗での価格`,
    arrives: (day) => `${day}お届け`,
    history: (low, high) =>
      `過去半年は${low}から${high}の間で推移しています。待ってもあまり安くなりそうにありません。`,
    historyLabel: "過去半年の価格推移",
    take: (name) => `${name}で進む`,
    taken: "選択中",
    colour: "色",
    colours: { cream: "クリーム", black: "ブラック", sage: "セージ" },
    quantity: "数量",
    pieces: (count) => `${count}点`,
    sendTo: "お届け先",
    places: {
      home: {
        name: "自宅",
        address: "〒150-0001 東京都渋谷区神宮前1-2-3 青葉ハイツ402",
      },
      gift: {
        name: "美咲",
        address: "〒220-0012 神奈川県横浜市西区みなとみらい4-5-6 港南コート305",
      },
      pickup: {
        name: "コンビニ受取",
        address: "〒150-0001 東京都渋谷区神宮前2-8-5 マチマート神宮前店",
      },
      other: { name: "別の住所" },
    },
    street: "番地、建物名",
    city: "郵便番号、都道府県、市区町村",
    arrival: "お届け予定",
    payWith: "支払い方法",
    card: { name: "Visa 末尾4242", note: "有効期限 2029年8月" },
    pays: ["paypay", "cash"],
    pointsLater: (amount) => `お届け後に${amount}相当のポイントが付きます。`,
    buy: (name, shop, sum) => `${name}を${shop}から${sum}で購入`,
    needsAddress: "先にお届け先の住所を入力してください。",
    gone: (colour, shop) => `${shop}では${colour}がちょうど売り切れました`,
    goneNote: "まだ注文も決済もされていません。近い候補はこちらです。",
    takeColour: (colour) => `同じ価格で${colour}にする`,
    takeShop: (shop, more) => `${shop}で同じ色にする（${more}）`,
    bought: "注文済み",
    order: "注文内容",
    number: "注文番号",
    numbers: { s1: "KB-48213", s2: "KM-70596", s3: "HB-31847" },
    track: "荷物の状況",
    trackSteps: {
      ordered: "注文済み",
      packed: "梱包済み",
      way: "配送中",
      there: "配達完了",
    },
    changeUntil: (time) =>
      `本日${time}までなら、色やお届け先の変更とキャンセルが無料でできます。到着後も30日以内は返品無料です。`,
    changeColour: "色を変える",
    changeTo: (colour) => `${colour}に変更する`,
    cancel: "注文をキャンセル",
    cancelYes: "注文をキャンセル",
    cancelTitle: "この注文をキャンセルしますか？",
    cancelBody: (name, sum) =>
      `${name}の発送を止め、お支払い方法へ${sum}を返金します。`,
    cancelled: (sum) =>
      `キャンセルしました。5日以内にお支払い方法へ${sum}が返金されます。`,
    keep: "キャンセルしない",
    newPlace: "新しいお届け先",
    redirectNote: "お届け先の変更は無料で、到着日も変わりません。",
    redirect: (place) => `お届け先を${place}に変える`,
    redirected: "お届け先を変更しました",
    marks:
      "動作見本のため、実際の注文は行われません。決済サービスのロゴは各社に帰属します。",
    scripts: {
      "土曜が妹の美咲の誕生日なので、コーヒーミルを贈りたいです。15,000円までで金曜までに届くものを探して、注文してもらえますか？":
        {
          text: "わかりました。合うタイプを絞るために、2つだけ教えてください。",
          inquiry: {
            questions: [
              {
                id: "early",
                kind: "single",
                question: "周りがまだ寝ている時間にコーヒーを淹れますか？",
                options: [
                  { value: "yes", label: "はい、朝早くに淹れます" },
                  { value: "no", label: "いいえ、音は気にしません" },
                ],
                placeholder: "その他",
              },
              {
                id: "cups",
                kind: "single",
                question: "一度にどのくらい淹れますか？",
                options: [
                  { value: "few", label: "1杯か2杯" },
                  { value: "many", label: "ポット1杯分まとめて" },
                ],
                placeholder: "その他",
              },
            ],
            then: {
              steps: [
                {
                  plan: "15,000円以下のコーヒーミルを検索中",
                  result: "金曜までに届く候補が3つ見つかりました",
                  detail:
                    "税込価格に送料とポイントを加味した実質総額で比較し、広告枠は除いています。",
                  ms: 1500,
                },
              ],
              text: "予算内で金曜までに届くものが3つ見つかりました。重視したい条件を選ぶと、順番が入れ替わります。",
              work: {
                kind: "shopping",
                given: { early: "{early}", cups: "{cups}" },
              },
            },
          },
        },
      chosen: {
        text: "**{name}**ですね。色とお届け先、支払い方法を確認してください。ボタンを押すまで注文は確定しません。",
        work: { kind: "order", given: { goods: "{goods}", shop: "{shop}" } },
      },
      ordered: {
        steps: [
          {
            plan: "注文を送信中",
            result: "{store}で注文が確定しました",
            ms: 1300,
          },
        ],
        text: "**{sum}**で注文しました。{name}は{day}に届く予定で、土曜に間に合います。",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
        next: ["お届け先を別の住所に変えられますか？"],
      },
      "お届け先を別の住所に変えられますか？": {
        steps: [
          {
            plan: "ショップに確認中",
            result: "まだお届け先を変更できます",
            ms: 1300,
          },
        ],
        text: "はい、まだ梱包前なので変更できます。どちらに送りますか？",
        work: {
          kind: "redirect",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
        },
      },
      redirected: {
        text: "変更しました。お届け先は**{address}**になり、予定どおり{day}に届きます。",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
      },
    },
  },
  zh: {
    title: "代挑礼物与下单",
    note: "助手按要求挑出三款礼物并对比价格，经确认后才会下单。点选更看重的条件，推荐顺序会随之调整。",
    ask: "周六是我妹妹林悦生日，想送她一台咖啡磨豆机，预算800元以内，周五前得送到。能帮我挑一台下单吗？",
    currency: "CNY",
    sign: "¥",
    limit: 800,
    step: 10,
    goods: {
      compact: {
        name: "汀兰迷你电动磨",
        kind: "电动，锥刀",
        reason: "一键研磨，耗时短，早上用也不容易吵醒家人。",
        drawback: "三款里价格最高。",
      },
      hand: {
        name: "青木手摇磨",
        kind: "手摇，钢芯磨盘",
        reason: "声音跟搅咖啡差不多，一大早磨豆也很安静。",
        drawback: "手摇大约要90秒，而且目前只有14条评价。",
      },
      basic: {
        name: "劲风基础款",
        kind: "电动，平刀",
        reason: "价格最实惠，而且最早送到。",
        drawback: "声音偏大，商品页也没有标注机身重量。",
      },
    },
    criteria: {
      quiet: "更安静",
      price: "更便宜",
      easy: "更省力",
      soon: "更快到",
    },
    leads: {
      none: (name) => `按刚才说的需求，${name}最合适。`,
      quiet: (name) => `更看重安静的话，${name}排第一。`,
      price: (name) => `更看重价格的话，${name}排第一。`,
      easy: (name) => `想更省力的话，${name}排第一。`,
      soon: (name) => `想尽早收到的话，${name}排第一。`,
      several: (name) => `综合这几点，${name}排第一。`,
    },
    choice: "咖啡磨豆机",
    noise: (decibels) => `${decibels} dB`,
    searching: (done, all) =>
      `已查完 ${done} 家店铺（共 ${all} 家），可以先看找到的款式。`,
    searched: (all) => `已对比 ${all} 家店铺，不含推广商品。`,
    compare: "对比全部三款",
    rows: {
      noise: { label: "噪音" },
      time: {
        label: "两杯耗时",
        values: { compact: "20秒", hand: "90秒", basic: "15秒" },
      },
      width: {
        label: "机身宽度",
        values: { compact: "12 cm", hand: "5.5 cm", basic: "16 cm" },
      },
      weight: { label: "重量", values: { compact: "1.4 kg", hand: "550 g" } },
      reviews: {
        label: "评价数",
        values: { compact: "2,140", hand: "14", basic: "860" },
      },
      grind: { label: "研磨粗细", value: "粗细可调" },
      warranty: { label: "质保", value: "2年" },
      returns: { label: "退换服务", value: "30天免费退货" },
    },
    shops: { s1: "街角豆仓", s2: "集物市集", s3: "栖居生活" },
    offers: {
      compact: {
        s1: { price: 729, shipping: 0, tax: 0, coupon: 50, points: 0 },
        s2: { price: 689, shipping: 15, tax: 0, coupon: 0, points: 0 },
        s3: { price: 719, shipping: 0, tax: 0, coupon: 20, points: 0 },
      },
      hand: {
        s1: { price: 549, shipping: 0, tax: 0, coupon: 30, points: 0 },
        s2: { price: 519, shipping: 12, tax: 0, coupon: 0, points: 0 },
        s3: { price: 539, shipping: 0, tax: 0, coupon: 0, points: 0 },
      },
      basic: {
        s1: { price: 359, shipping: 12, tax: 0, coupon: 0, points: 0 },
        s2: { price: 389, shipping: 0, tax: 0, coupon: 30, points: 0 },
        s3: { price: 379, shipping: 0, tax: 0, coupon: 0, points: 0 },
      },
    },
    parts: {
      shipping: "运费",
      tax: "税费",
      coupon: "满减优惠",
      points: "积分抵扣",
    },
    free: "免费",
    prices: (name) => `${name}三家店铺比价`,
    arrives: (day) => `预计${day}送达`,
    history: (low, high) =>
      `近半年售价在 ${low} 到 ${high} 之间，再等降价空间也不大。`,
    historyLabel: "近半年价格走势",
    take: (name) => `选${name}`,
    taken: "已选",
    colour: "颜色",
    colours: { cream: "奶油白", black: "曜石黑", sage: "鼠尾草绿" },
    quantity: "数量",
    pieces: (count) => `${count}件`,
    sendTo: "收货地址",
    places: {
      home: { name: "家里", address: "上海市徐汇区桂林路128弄6号502室" },
      gift: { name: "林悦", address: "上海市静安区延平路245弄3号1104室" },
      pickup: {
        name: "小区快递柜",
        address: "上海市徐汇区桂林路128弄东门智能快递柜",
      },
      other: { name: "其他地址" },
    },
    street: "街道门牌与房号",
    city: "省市区与邮编",
    arrival: "预计送达",
    payWith: "支付方式",
    card: { name: "Visa 尾号 4242", note: "2029年8月到期" },
    pays: ["alipay", "wechat-pay"],
    pointsLater: (amount) => `收货后返价值 ${amount} 的积分。`,
    buy: (name, shop, sum) => `在${shop}下单${name}（${sum}）`,
    needsAddress: "请先填写收货地址。",
    gone: (colour, shop) => `${shop}的${colour}刚刚售罄`,
    goneNote: "尚未下单扣款，下面是几个最接近的选择：",
    takeColour: (colour) => `同价改选${colour}`,
    takeShop: (shop, more) => `在${shop}买同色（${more}）`,
    bought: "已下单",
    order: "订单",
    number: "订单号",
    numbers: { s1: "DC-48213", s2: "JW-70596", s3: "QJ-31847" },
    track: "物流进度",
    trackSteps: {
      ordered: "已下单",
      packed: "已打包",
      way: "运输中",
      there: "已签收",
    },
    changeUntil: (time) =>
      `今天 ${time} 前可免费改颜色、改地址或取消订单；签收后30天内支持免费退货。`,
    changeColour: "修改颜色",
    changeTo: (colour) => `改为${colour}`,
    cancel: "取消订单",
    cancelYes: "取消订单",
    cancelTitle: "确认取消这笔订单？",
    cancelBody: (name, sum) => `${name}将停止发货，实付的 ${sum} 会原路退回。`,
    cancelled: (sum) => `订单已取消，${sum} 将在5个工作日内原路退回。`,
    keep: "保留订单",
    newPlace: "新收货地址",
    redirectNote: "修改地址不收额外费用，预计送达时间不变。",
    redirect: (place) => `改寄到${place}`,
    redirected: "地址已修改",
    marks: "本页仅为演示，不会真实下单或扣款。各支付标识归其权利人所有。",
    scripts: {
      "周六是我妹妹林悦生日，想送她一台咖啡磨豆机，预算800元以内，周五前得送到。能帮我挑一台下单吗？":
        {
          text: "没问题。先确认两个小问题，好判断哪类磨豆机更适合她：",
          inquiry: {
            questions: [
              {
                id: "early",
                kind: "single",
                question: "她做咖啡时，家里还有人在睡觉吗？",
                options: [
                  { value: "yes", label: "有，一般一大早做" },
                  { value: "no", label: "没有，声音大点也没关系" },
                ],
                placeholder: "其他情况",
              },
              {
                id: "cups",
                kind: "single",
                question: "她平时一次做多少？",
                options: [
                  { value: "few", label: "一两杯" },
                  { value: "many", label: "一整壶" },
                ],
                placeholder: "其他分量",
              },
            ],
            then: {
              steps: [
                {
                  plan: "筛选800元以内的咖啡磨豆机",
                  result: "找到3款周五前能送到的款式",
                  detail: "按含运费与优惠后的到手价计算，已剔除推广商品。",
                  ms: 1500,
                },
              ],
              text: "这三款都在预算内，周五前都能送到。点选更看重的条件，我再按优先级重新排。",
              work: {
                kind: "shopping",
                given: { early: "{early}", cups: "{cups}" },
              },
            },
          },
        },
      chosen: {
        text: "好，就选**{name}**。请核对颜色、地址和支付方式，点击下方按钮前不会扣款下单。",
        work: { kind: "order", given: { goods: "{goods}", shop: "{shop}" } },
      },
      ordered: {
        steps: [
          { plan: "正在提交订单", result: "{store}已确认接单", ms: 1300 },
        ],
        text: "已下单，实付 **{sum}**。{name}预计{day}送达，赶得上周六生日。",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
        next: ["还能改收货地址吗？"],
      },
      "还能改收货地址吗？": {
        steps: [
          { plan: "正在向商家确认", result: "当前仍可修改收货地址", ms: 1300 },
        ],
        text: "可以改，仓库还没打包。要改寄到哪里？",
        work: {
          kind: "redirect",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
        },
      },
      redirected: {
        text: "改好了，包裹会寄往**{address}**，仍预计{day}送达。",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
      },
    },
  },
  en: {
    title: "Shopping",
    note: "An agent finds a gift, compares three options, and places the order once confirmed. Toggle what matters most to re-rank the picks.",
    ask: "I need a coffee grinder for my sister Emma’s birthday on Saturday. Budget is $120, and it needs to get here by Friday. Can you find one and order it?",
    currency: "USD",
    sign: "$",
    limit: 120,
    step: 1,
    goods: {
      compact: {
        name: "Tilden Compact",
        kind: "Electric, conical burrs",
        reason:
          "One-touch grind that finishes fast enough not to wake the house.",
        drawback: "Priciest of the three.",
      },
      hand: {
        name: "Alder Hand Mill",
        kind: "Manual crank, steel burrs",
        reason:
          "Barely louder than stirring a mug, keeping early mornings quiet.",
        drawback:
          "Takes about 90 seconds of cranking, and only has 14 reviews.",
      },
      basic: {
        name: "Brisk Basic",
        kind: "Electric, flat burrs",
        reason: "Lowest price of the bunch and arrives the earliest.",
        drawback: "Loud motor, and the manufacturer doesn’t list a weight.",
      },
    },
    criteria: {
      quiet: "Quieter",
      price: "Cheaper",
      easy: "Less effort",
      soon: "Sooner",
    },
    leads: {
      none: (name) => `${name} is the closest match for what you asked.`,
      quiet: (name) => `Prioritizing low noise puts ${name} on top.`,
      price: (name) => `Prioritizing price puts ${name} on top.`,
      easy: (name) => `Prioritizing convenience puts ${name} on top.`,
      soon: (name) => `Prioritizing earlier delivery puts ${name} on top.`,
      several: (name) => `Weighing all of those together puts ${name} on top.`,
    },
    choice: "Coffee grinders",
    noise: (decibels) => `${decibels} dB`,
    searching: (done, all) =>
      `Checked ${done} of ${all} stores. Here is what came back so far.`,
    searched: (all) => `Checked ${all} stores. Sponsored listings excluded.`,
    compare: "Compare all three",
    rows: {
      noise: { label: "Noise" },
      time: {
        label: "2-cup grind",
        values: { compact: "20 sec", hand: "90 sec", basic: "15 sec" },
      },
      width: {
        label: "Width",
        values: { compact: "4.7 in", hand: "2.2 in", basic: "6.3 in" },
      },
      weight: {
        label: "Weight",
        values: { compact: "3.1 lb", hand: "1.2 lb" },
      },
      reviews: {
        label: "Reviews",
        values: { compact: "2,140", hand: "14", basic: "860" },
      },
      grind: { label: "Grind range", value: "Adjustable, fine to coarse" },
      warranty: { label: "Warranty", value: "2 years" },
      returns: { label: "Returns", value: "Free within 30 days" },
    },
    shops: { s1: "Corner & Bean", s2: "Kettle Market", s3: "Homewell" },
    offers: {
      compact: {
        s1: { price: 99, shipping: 0, tax: 9, coupon: 0, points: 0 },
        s2: { price: 94, shipping: 8, tax: 9, coupon: 0, points: 0 },
        s3: { price: 104, shipping: 0, tax: 9, coupon: 0, points: 0 },
      },
      hand: {
        s1: { price: 79, shipping: 0, tax: 7, coupon: 0, points: 0 },
        s2: { price: 74, shipping: 8, tax: 7, coupon: 0, points: 0 },
        s3: { price: 84, shipping: 0, tax: 7, coupon: 0, points: 0 },
      },
      basic: {
        s1: { price: 59, shipping: 8, tax: 6, coupon: 0, points: 0 },
        s2: { price: 64, shipping: 0, tax: 6, coupon: 0, points: 0 },
        s3: { price: 68, shipping: 0, tax: 6, coupon: 0, points: 0 },
      },
    },
    parts: {
      shipping: "Shipping",
      tax: "Sales tax",
      coupon: "Coupon",
      points: "Rewards",
    },
    free: "Free",
    prices: (name) => `${name} across three stores`,
    arrives: (day) => `Arrives ${day}`,
    history: (low, high) =>
      `Sold between ${low} and ${high} over the past six months, so waiting probably won’t save much.`,
    historyLabel: "6-month price range",
    take: (name) => `Continue with ${name}`,
    taken: "Selected",
    colour: "Color",
    colours: { cream: "Cream", black: "Black", sage: "Sage" },
    quantity: "Quantity",
    pieces: (count) => `Qty ${count}`,
    sendTo: "Ship to",
    places: {
      home: {
        name: "Home",
        address: "218 Maple St, Apt 4B, Brooklyn, NY 11215",
      },
      gift: { name: "Emma", address: "67 Garden Rd, Montclair, NJ 07042" },
      pickup: {
        name: "Pickup locker",
        address: "Locker 12, 340 Court St, Brooklyn, NY 11231",
      },
      other: { name: "New address" },
    },
    street: "Street address",
    city: "City, state, and ZIP",
    arrival: "Delivery",
    payWith: "Payment method",
    card: { name: "Visa ending in 4242", note: "Expires Aug 2029" },
    pays: ["apple-pay", "google-pay"],
    pointsLater: (amount) => `${amount} in rewards added after delivery.`,
    buy: (name, shop, sum) => `Buy ${name} at ${shop} for ${sum}`,
    needsAddress: "Enter a shipping address first.",
    gone: (colour, shop) => `${colour} just sold out at ${shop}`,
    goneNote: "Nothing was ordered or charged. Closest alternatives:",
    takeColour: (colour) => `Switch to ${colour} at the same price`,
    takeShop: (shop, more) => `Get the same color from ${shop} (${more})`,
    bought: "Ordered",
    order: "Order",
    number: "Order number",
    numbers: { s1: "CB-48213", s2: "KM-70596", s3: "HW-31847" },
    track: "Package status",
    trackSteps: {
      ordered: "Ordered",
      packed: "Packed",
      way: "In transit",
      there: "Delivered",
    },
    changeUntil: (time) =>
      `Free to change the color or address, or cancel the order, until ${time} today. Free returns for 30 days after delivery.`,
    changeColour: "Change color",
    changeTo: (colour) => `Switch to ${colour}`,
    cancel: "Cancel order",
    cancelYes: "Cancel order",
    cancelTitle: "Cancel this order?",
    cancelBody: (name, sum) =>
      `${name} won’t ship, and ${sum} will be refunded to the original payment method.`,
    cancelled: (sum) =>
      `Order canceled. ${sum} will go back to the original payment method within five business days.`,
    keep: "Keep order",
    newPlace: "Updated address",
    redirectNote:
      "Updating the shipping address is free and won’t delay delivery.",
    redirect: (place) => `Ship to ${place} instead`,
    redirected: "Address updated",
    marks:
      "Nothing is actually purchased on this page. Payment marks belong to their respective owners.",
    scripts: {
      "I need a coffee grinder for my sister Emma’s birthday on Saturday. Budget is $120, and it needs to get here by Friday. Can you find one and order it?":
        {
          text: "Happy to help. Two quick questions to narrow down the right type:",
          inquiry: {
            questions: [
              {
                id: "early",
                kind: "single",
                question:
                  "Does she make coffee while everyone else is still asleep?",
                options: [
                  { value: "yes", label: "Yes, early mornings" },
                  { value: "no", label: "No, noise isn’t an issue" },
                ],
                placeholder: "Other details",
              },
              {
                id: "cups",
                kind: "single",
                question: "How much does she usually brew at once?",
                options: [
                  { value: "few", label: "One or two cups" },
                  { value: "many", label: "A full pot" },
                ],
                placeholder: "Other details",
              },
            ],
            then: {
              steps: [
                {
                  plan: "Searching for grinders under $120",
                  result: "Found three arriving by Friday",
                  detail:
                    "Totals include shipping and sales tax, with sponsored listings excluded.",
                  ms: 1500,
                },
              ],
              text: "Here are three options within budget that arrive by Friday. Pick any priority below to re-rank them.",
              work: {
                kind: "shopping",
                given: { early: "{early}", cups: "{cups}" },
              },
            },
          },
        },
      chosen: {
        text: "Going with **{name}**. Review the color, shipping address, and payment method below. Nothing is placed until you confirm.",
        work: { kind: "order", given: { goods: "{goods}", shop: "{shop}" } },
      },
      ordered: {
        steps: [
          { plan: "Placing order", result: "Confirmed with {store}", ms: 1300 },
        ],
        text: "Ordered for **{sum}**. {name} arrives {day}, right in time for Saturday.",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
        next: ["Can I change the shipping address?"],
      },
      "Can I change the shipping address?": {
        steps: [
          {
            plan: "Checking order status with store",
            result: "Address can still be updated",
            ms: 1300,
          },
        ],
        text: "Yes, it hasn’t been packed yet. Where should it ship instead?",
        work: {
          kind: "redirect",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
        },
      },
      redirected: {
        text: "Updated. The package is now heading to **{address}** and still arrives {day}.",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
      },
    },
  },
});
