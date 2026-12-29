import { useState } from "react";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Radio, RadioGroup, RadioTile } from "../../registry/ui/radio-group";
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
      <Example title={t.oneDisabled} of={OneDisabled} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={Delivery} />
    </Examples>
  );
}
