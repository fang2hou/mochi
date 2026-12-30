import { useState } from "react";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { formatMoney } from "../../registry/ui/money-format";
import { Radio, RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { useUiLocale } from "../../registry/ui/ui-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ラジオグループ", zh: "单选框组", en: "Radio group" },
  group: "choices",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    row: "横並び",
    withText: "説明文付き",
    cards: "カード形式",
    cardsNote: "説明を添えてしっかり選ばせたいときは card を使います。",
    oneDisabled: "無効な選択肢",
    disabled: "無効",
    scene: "配送方法の選択",
    fee: "送料",
    free: "無料",
    yen: "480円",
    range: "通知の範囲",
    all: "すべての更新",
    mine: "自分宛てのみ",
    none: "受け取らない",
    digest: "1日1回のまとめ",
    language: "言語",
    delivery: "配送方法",
    standard: "通常配送",
    standardNote: "3〜5日でお届けします。送料は無料です。",
    express: "お急ぎ便",
    expressNote: "翌日にお届けします。送料は480円です。",
    pickup: "店舗で受け取る",
    pickupNote: "準備ができたらメールでお知らせします。",
    tiles: "サイズ",
    tilesNote: "goneを指定すると、売り切れの選択肢も隠さずに表示できます。",
    size: "サイズ",
    restock: "5月再入荷",
    fewLeft: "残り2点",
    colours: "カラー",
    coloursNote:
      "swatchには任意のCSS背景を指定でき、横のラベルで色名を言葉として伝えます。",
    colour: "カラー",
    sage: "セージ",
    clay: "テラコッタ",
    oat: "オートミール",
    stripe: "ブルーストライプ",
    times: "予約時間",
    time: "開始時間",
    seats3: "3席",
    seats1: "1席",
    full: "満席",
    differences: "選択中の候補との比較",
    differencesNote:
      "選択中の候補との差を算出して渡すことで、選び直すたびに差分表示も切り替わります。",
    reasons: "提案理由を添える",
    reasonsNote:
      "reasonにはAIのアイコンが付きます。おすすめを付けるのは最大1件に絞ります。",
    train: "金沢行きの列車",
    arrives: "11:59着",
    arrivesLater: "12:29着",
    earlier: "30分早い",
    later: "30分遅い",
    cheaper: "−¥800",
    dearer: "+¥800",
    proposals: "候補の日時",
    tuesday: "1月26日（火）",
    wednesday: "1月27日（水）",
    best: "全員空いており、9:00前の参加もありません",
    straight: "全員空いていますが、鈴木さんは直前まで別の予定があります",
    sendTo: "お届け先",
    sendToNote:
      "一覧にないものを選ぶタイルにはotherを付けます。行に1つだけ残ると、幅いっぱいに広がります。",
    home: "自宅",
    homeAddress: "〒150-0001 東京都渋谷区神宮前1-2-3",
    friend: "美咲",
    friendAddress: "〒220-0012 横浜市西区みなとみらい4-5-6",
    otherAddress: "別の住所",
    amount: "金額",
    sums: [1000, 3000, 5000, 10000],
    currency: "JPY",
  },
  zh: {
    basic: "基本用法",
    row: "水平排列",
    withText: "带说明",
    cards: "卡片样式",
    cardsNote: "",
    oneDisabled: "禁用其中一项",
    disabled: "禁用",
    scene: "选择配送方式",
    fee: "运费",
    free: "免费",
    yen: "12 元",
    range: "通知设置",
    all: "所有更新",
    mine: "只看提到我的",
    none: "不接收",
    digest: "每天汇总一次",
    language: "语言",
    delivery: "配送方式",
    standard: "普通配送",
    standardNote: "3–5 天送达，免运费。",
    express: "加急配送",
    expressNote: "次日送达，运费 12 元。",
    pickup: "到店自取",
    pickupNote: "备好后会发短信通知。",
    tiles: "尺码",
    tilesNote: "设置gone可让已售罄的选项继续显示。",
    size: "尺码",
    restock: "5月补货",
    fewLeft: "仅剩2件",
    colours: "颜色",
    coloursNote: "swatch支持任意CSS背景，旁边的文字会标明颜色名称。",
    colour: "颜色",
    sage: "鼠尾草绿",
    clay: "陶土红",
    oat: "燕麦色",
    stripe: "墨蓝条纹",
    times: "预约时段",
    time: "开始时间",
    seats3: "3个名额",
    seats1: "1个名额",
    full: "已满",
    differences: "与当前所选对比",
    differencesNote:
      "以当前选中项为基准计算 differences，每次切换都会重新换算差值。",
    reasons: "附带推荐理由",
    reasonsNote: "reason 会带上Agent 标识，最多只将其中一项设为推荐。",
    train: "前往长沙的列车",
    arrives: "11:59 到达",
    arrivesLater: "12:29 到达",
    earlier: "早 30 分钟",
    later: "晚 30 分钟",
    cheaper: "−¥28",
    dearer: "+¥28",
    proposals: "建议时段",
    tuesday: "1月26日 周二",
    wednesday: "1月27日 周三",
    best: "全员有空，且无人早于 9:00",
    straight: "全员有空，周雯刚结束上一场会",
    sendTo: "收货地址",
    sendToNote: "列表之外的选项用other标记，独占一行时会自动撑满整行。",
    home: "家里",
    homeAddress: "上海市徐汇区桂林路128弄6号502室",
    friend: "林悦",
    friendAddress: "上海市静安区延平路245弄3号1104室",
    otherAddress: "其他地址",
    amount: "面额",
    sums: [50, 100, 200, 500],
    currency: "CNY",
  },
  en: {
    basic: "Basic",
    row: "Horizontal",
    withText: "With descriptions",
    cards: "Cards",
    cardsNote: "",
    oneDisabled: "Disabled option",
    disabled: "Disabled",
    scene: "Shipping options",
    fee: "Shipping",
    free: "Free",
    yen: "$5",
    range: "Notifications",
    all: "All updates",
    mine: "Mentions and replies",
    none: "None",
    digest: "Daily digest",
    language: "Language",
    delivery: "Shipping method",
    standard: "Standard",
    standardNote: "3–5 business days, free.",
    express: "Express",
    expressNote: "Next business day, $5.",
    pickup: "Store pickup",
    pickupNote: "We’ll email you when your order is ready.",
    tiles: "Sizes",
    tilesNote: "gone keeps a sold-out option visible.",
    size: "Size",
    restock: "Back in May",
    fewLeft: "2 left",
    colours: "Colors",
    coloursNote:
      "swatch accepts any CSS background, while the label beside it names the color in words.",
    colour: "Color",
    sage: "Sage",
    clay: "Clay",
    oat: "Oat",
    stripe: "Blue stripe",
    times: "Time slots",
    time: "Start time",
    seats3: "3 seats",
    seats1: "1 seat",
    full: "Full",
    differences: "Comparing against the selection",
    differencesNote:
      "Compute differences relative to the active option so they update whenever the selection changes.",
    reasons: "Reasons and recommendations",
    reasonsNote:
      "reason renders with the AI icon. Mark at most one option as recommended.",
    train: "Train to Baltimore",
    arrives: "Arrives 11:59",
    arrivesLater: "Arrives 12:29",
    earlier: "30 min earlier",
    later: "30 min later",
    cheaper: "−$14",
    dearer: "+$14",
    proposals: "Suggested times",
    tuesday: "Tuesday, January 26",
    wednesday: "Wednesday, January 27",
    best: "Everyone is free, nobody starts before 9:00",
    straight: "Everyone is free, Grace comes straight from another meeting",
    sendTo: "Ship to",
    sendToNote:
      "Mark the way out of the list with other. Alone in its row, it takes the full width.",
    home: "Home",
    homeAddress: "218 Maple St, Apt 4B, Brooklyn, NY 11215",
    friend: "Emma",
    friendAddress: "67 Garden Rd, Montclair, NJ 07042",
    otherAddress: "New address",
    amount: "Amount",
    sums: [15, 25, 50, 100],
    currency: "USD",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range}>
      <FormControlLabel control={<Radio value="all" />}>
        {t.all}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        {t.mine}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="none" />}>
        {t.none}
      </FormControlLabel>
    </RadioGroup>
  );
}

function InRow() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label={t.language}
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <FormControlLabel control={<Radio value="ja" />}>日本語</FormControlLabel>
      <FormControlLabel control={<Radio value="zh" />}>
        简体中文
      </FormControlLabel>
      <FormControlLabel control={<Radio value="en" />}>
        English
      </FormControlLabel>
    </RadioGroup>
  );
}

function WithDescription() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="standard" aria-label={t.delivery}>
      <FormControlLabel
        control={<Radio value="standard" />}
        description={t.standardNote}
      >
        {t.standard}
      </FormControlLabel>
      <FormControlLabel
        control={<Radio value="express" />}
        description={t.expressNote}
      >
        {t.express}
      </FormControlLabel>
    </RadioGroup>
  );
}

function Cards() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label={t.delivery}
      style={{ width: 420 }}
    >
      <FormControlLabel
        card
        control={<Radio value="standard" />}
        description={t.standardNote}
      >
        {t.standard}
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="express" />}
        description={t.expressNote}
      >
        {t.express}
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="pickup" />}
        description={t.pickupNote}
      >
        {t.pickup}
      </FormControlLabel>
    </RadioGroup>
  );
}

function OneDisabled() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range}>
      <FormControlLabel control={<Radio value="all" />}>
        {t.all}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        {t.mine}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="digest" disabled />}>
        {t.digest}
      </FormControlLabel>
    </RadioGroup>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range} disabled>
      <FormControlLabel control={<Radio value="all" />}>
        {t.all}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        {t.mine}
      </FormControlLabel>
    </RadioGroup>
  );
}

function Delivery() {
  const t = useTexts(texts);
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label={t.delivery}
      >
        <FormControlLabel card control={<Radio value="standard" />}>
          {t.standard}
        </FormControlLabel>
        <FormControlLabel card control={<Radio value="express" />}>
          {t.express}
        </FormControlLabel>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{t.fee}</span>
        <strong>{delivery === "express" ? t.yen : t.free}</strong>
      </div>
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="m" aria-label={t.size} style={{ width: 340 }}>
      <RadioTile value="xs">XS</RadioTile>
      <RadioTile value="s">S</RadioTile>
      <RadioTile value="m">M</RadioTile>
      <RadioTile value="l" gone>
        L
      </RadioTile>
    </RadioGroup>
  );
}

function Colors() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="sage"
      aria-label={t.colour}
      style={{ width: 340 }}
    >
      <RadioTile value="sage" swatch="#a9b9a0">
        {t.sage}
      </RadioTile>
      <RadioTile value="clay" swatch="#a9573c">
        {t.clay}
      </RadioTile>
      <RadioTile value="oat" swatch="#f4eee0">
        {t.oat}
      </RadioTile>
      <RadioTile
        value="stripe"
        swatch="repeating-linear-gradient(90deg, #2f4a6d 0 3px, #ffffff 3px 6px)"
      >
        {t.stripe}
      </RadioTile>
    </RadioGroup>
  );
}

function Times() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="10:30" aria-label={t.time} style={{ width: 420 }}>
      <RadioTile value="09:00" gone={t.full}>
        9:00
      </RadioTile>
      <RadioTile value="10:30" note={t.seats3}>
        10:30
      </RadioTile>
      <RadioTile value="13:00" note={t.seats1}>
        13:00
      </RadioTile>
      <RadioTile value="14:30">14:30</RadioTile>
      <RadioTile value="16:00">16:00</RadioTile>
      <RadioTile value="17:30" note={t.seats3}>
        17:30
      </RadioTile>
    </RadioGroup>
  );
}

function Amounts() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  return (
    <RadioGroup
      defaultValue={t.sums[1]}
      aria-label={t.amount}
      style={{ width: 420 }}
    >
      {t.sums.map((sum) => (
        <RadioTile key={sum} value={sum}>
          {formatMoney(sum, { currency: t.currency, locale, short: true })}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}

function Addresses() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="home"
      aria-label={t.sendTo}
      style={{ width: 400 }}
    >
      <RadioTile value="home" note={t.homeAddress}>
        {t.home}
      </RadioTile>
      <RadioTile value="friend" note={t.friendAddress}>
        {t.friend}
      </RadioTile>
      <RadioTile value="other" other>
        {t.otherAddress}
      </RadioTile>
    </RadioGroup>
  );
}

function Differences() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="9:33" aria-label={t.train} style={{ width: 400 }}>
      <RadioTile
        value="9:33"
        note={t.arrives}
        differences={[t.earlier, t.cheaper]}
      >
        09:33
      </RadioTile>
      <RadioTile
        value="10:03"
        note={t.arrivesLater}
        differences={[t.later, t.dearer]}
      >
        10:03
      </RadioTile>
    </RadioGroup>
  );
}

function Reasons() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="tuesday"
      aria-label={t.proposals}
      style={{ width: 480 }}
    >
      <RadioTile value="tuesday" note={t.tuesday} reason={t.best} recommended>
        17:00–18:00
      </RadioTile>
      <RadioTile value="wednesday" note={t.wednesday} reason={t.straight}>
        17:00–18:00
      </RadioTile>
    </RadioGroup>
  );
}

export default function RadioGroupDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.row} of={InRow} />
      <Example title={t.withText} of={WithDescription} />
      <Example title={t.cards} note={t.cardsNote} of={Cards} />
      <Example title={t.tiles} note={t.tilesNote} of={Sizes} />
      <Example title={t.colours} note={t.coloursNote} of={Colors} />
      <Example title={t.times} of={Times} />
      <Example title={t.amount} of={Amounts} />
      <Example title={t.sendTo} note={t.sendToNote} of={Addresses} />
      <Example
        title={t.differences}
        note={t.differencesNote}
        of={Differences}
      />
      <Example title={t.reasons} note={t.reasonsNote} of={Reasons} />
      <Example title={t.oneDisabled} of={OneDisabled} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={Delivery} />
    </Examples>
  );
}
