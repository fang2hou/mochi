import { Leaf, Link } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { MemberCard } from "../../registry/ui/member-card";
import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "../../registry/ui/point-marks";
import { CardWallet } from "../../registry/ui/till-card";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "会員証", zh: "会员卡", en: "Member card" },
  group: "display",
  order: 14,
};

export const texts = defineTexts({
  ja: {
    till: "レジでの提示",
    tillNote:
      "各カードにvalueを渡します。もう一度押すかEscapeで閉じ、コード表示中は画面が消灯しません。",
    programs: "共通ポイントカード",
    programsNote:
      "ロゴはpoint-marksから使えます。実在のカード券面は保護されているため、シンプルなデザインに留めています。",
    one: "1枚で表示",
    oneNote:
      "defaultOpenで最初からコードを開いた状態にできます。番号を押すとコピーされます。",
    levels: "ランクと達成状況",
    stamps: "スタンプカード",
    formats: "バーコードとQRコード",
    formatsNote: "バーコードはCode 128形式で、半角英数字のみ対応しています。",
    codeNote: "表示番号と異なるコード",
    codeNoteNote:
      "読み取り用の値はcodeに、画面表示とコピー用の番号はnumberに渡します。",
    advice: "カード本体も一緒に見せる",
    adviceDo:
      "どの会員証か店員が一目でわかり、そのままコードをスキャンできます。",
    adviceDont: "番号だけでは店員が手入力する手間がかかります。",
    link: "会員証を連携",
    first: "あおばポイント",
    second: "みなとポイント",
    shop: "そよかぜマート",
    cafe: "こむぎ堂ベーカリー",
    level: "シルバー",
    nextLevel: "ゴールド",
    untilNext: "260ポイント",
    expiry: "120ポイントが1月31日に失効",
    reward: "スタンプ10個でコーヒー1杯無料",
    rewardReady: "次回のコーヒーが1杯無料です",
    addStamp: "スタンプを押す",
    newCard: "新しいカードを使う",
    codeChanges: "5分ごとに更新されます",
    currency: "JPY",
    points: 1240,
    worth: 1240,
    secondPoints: 386,
    secondWorth: 386,
    shopPoints: 740,
  },
  zh: {
    till: "收银台出示",
    tillNote:
      "为每张卡传入各自的 value。按 Escape 或再次点击即可收回，展开条码期间屏幕保持常亮。",
    programs: "日本积分卡",
    programsNote: "标识来自 point-marks。由于原卡面设计受保护，卡面保持简洁。",
    one: "单张会员卡",
    oneNote: "设置 defaultOpen 可默认展开条码，点击卡号即可复制。",
    levels: "等级与升级进度",
    stamps: "集章卡",
    formats: "条形码与二维码",
    formatsNote: "条形码采用 Code 128 格式，仅支持英文字母和数字。",
    codeNote: "扫码内容与展示卡号不同",
    codeNoteNote: "code 设置扫码读取的内容，number 设置卡面展示和复制的卡号。",
    advice: "保留完整卡面",
    adviceDo: "店员一眼就能认出是哪张会员卡，并直接扫描旁边的码。",
    adviceDont: "只显示一串卡号，店员只能手动输入。",
    link: "绑定会员卡",
    first: "云杉积分",
    second: "湾畔优享",
    shop: "竹巷生鲜",
    cafe: "街角烘焙",
    level: "银卡",
    nextLevel: "金卡",
    untilNext: "260 积分",
    expiry: "120 积分将于 1 月 31 日过期",
    reward: "集满 10 个章赠一杯咖啡",
    rewardReady: "下一杯咖啡免费",
    addStamp: "盖一个章",
    newCard: "换一张新卡",
    codeChanges: "每 5 分钟自动刷新",
    currency: "CNY",
    points: 2300,
    worth: 23,
    secondPoints: 860,
    secondWorth: 8.6,
    shopPoints: 740,
  },
  en: {
    till: "At the register",
    tillNote:
      "Give each card a unique value. Press Escape or select the card again to put it away, and the screen stays awake while a code is open.",
    programs: "Japanese point programs",
    programsNote:
      "The marks come from point-marks, and the cards stay plain because the real card designs are protected.",
    one: "Single card",
    oneNote:
      "Set defaultOpen to show the code right away. Selecting the number copies it.",
    levels: "Tiers and progress",
    stamps: "Stamp card",
    formats: "Barcode and QR code",
    formatsNote:
      "Barcodes use Code 128 and accept Latin letters and digits only.",
    codeNote: "Separate scan and display values",
    codeNoteNote:
      "code sets the scanned value, while number sets what is shown and copied.",
    advice: "Keep the card visible",
    adviceDo:
      "Cashiers can spot which card it is at a glance and scan the code beside it.",
    adviceDont: "A bare number has to be keyed in by hand.",
    link: "Link a card",
    first: "Juniper Points",
    second: "Harbor Rewards",
    shop: "Paper Lane Grocery",
    cafe: "Corner Oven",
    level: "Silver",
    nextLevel: "Gold",
    untilNext: "260 points",
    expiry: "120 points expire Jan 31",
    reward: "10 stamps for a free coffee",
    rewardReady: "Your next coffee is free",
    addStamp: "Add a stamp",
    newCard: "Start a new card",
    codeChanges: "Refreshes every 5 minutes",
    currency: "USD",
    points: 1240,
    worth: 12.4,
    secondPoints: 386,
    secondWorth: 3.86,
    shopPoints: 740,
  },
});

function AtTheTill() {
  const t = useTexts(texts);
  const [card, setCard] = useState<string>();
  return (
    <CardWallet
      value={card}
      onValueChange={setCard}
      style={{ width: 360 }}
      action={
        <Button tone="plain" leading={<Icon icon={Link} size={16} />}>
          {t.link}
        </Button>
      }
    >
      <MemberCard
        value="first"
        name={t.first}
        color="var(--color-warning)"
        number="000012345678901"
        points={t.points}
        worth={t.worth}
        currency={t.currency}
        note={t.expiry}
      />
      <MemberCard
        value="second"
        name={t.second}
        color="var(--color-danger)"
        number="000098765432109"
        points={t.secondPoints}
        worth={t.secondWorth}
        currency={t.currency}
      />
      <MemberCard
        value="shop"
        name={t.shop}
        mark={<Icon icon={Leaf} size={24} />}
        level={t.level}
        color="var(--color-success)"
        number="0000246813579"
        points={t.shopPoints}
        next={{ name: t.nextLevel, left: t.untilNext, share: 0.74 }}
      />
      <MemberCard
        value="cafe"
        name={t.cafe}
        color="var(--color-accent-fill)"
        format="qr"
        number="0000135792468"
        stamps={{ got: 7, of: 10 }}
        note={t.reward}
      />
    </CardWallet>
  );
}

function JapanesePrograms() {
  return (
    <CardWallet style={{ width: 360 }} defaultValue="ponta">
      <MemberCard
        value="ponta"
        name="Ponta"
        wordmark={<PontaMark form="full" />}
        number="000012345678901"
        points={1240}
      />
      <MemberCard
        value="d-point"
        name="dポイント"
        mark={<DPointMark />}
        number="000098765432109"
        points={386}
      />
      <MemberCard
        value="rakuten"
        name="楽天ポイント"
        mark={<RakutenPointMark />}
        number="0000135792468013"
        points={2050}
      />
      <MemberCard
        value="v-point"
        name="Vポイント"
        mark={<VPointMark />}
        number="0000246813579024"
        points={92}
      />
    </CardWallet>
  );
}

function OneCard() {
  const t = useTexts(texts);
  return (
    <MemberCard
      defaultOpen
      name={t.first}
      color="var(--color-warning)"
      number="000012345678901"
      points={t.points}
      worth={t.worth}
      currency={t.currency}
      note={t.expiry}
      style={{ width: 360 }}
    />
  );
}

function Stamps() {
  const t = useTexts(texts);
  const [got, setGot] = useState(7);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 360,
      }}
    >
      <Button tone="ghost" onClick={() => setGot(got === 10 ? 0 : got + 1)}>
        {got === 10 ? t.newCard : t.addStamp}
      </Button>
      <MemberCard
        name={t.cafe}
        color="var(--color-accent-fill)"
        format="qr"
        number="0000135792468"
        stamps={{ got, of: 10 }}
        note={got === 10 ? t.rewardReady : t.reward}
      />
    </div>
  );
}

function Level() {
  const t = useTexts(texts);
  return (
    <MemberCard
      name={t.shop}
      mark={<Icon icon={Leaf} size={24} />}
      level={t.level}
      color="var(--color-success)"
      number="0000246813579"
      points={t.shopPoints}
      next={{ name: t.nextLevel, left: t.untilNext, share: 0.74 }}
      style={{ width: 360 }}
    />
  );
}

function CodeFormat() {
  const t = useTexts(texts);
  return (
    <Variants by="format" wide>
      <MemberCard
        format="bar"
        defaultOpen
        name={t.shop}
        color="var(--color-success)"
        number="0000246813579"
        points={t.shopPoints}
      />
      <MemberCard
        format="qr"
        defaultOpen
        name={t.shop}
        color="var(--color-success)"
        number="0000246813579"
        points={t.shopPoints}
      />
    </Variants>
  );
}

function CodeNote() {
  const t = useTexts(texts);
  return (
    <MemberCard
      defaultOpen
      name={t.second}
      color="var(--color-danger)"
      number="000098765432109"
      code="M000098765432109"
      codeNote={t.codeChanges}
      points={t.secondPoints}
      style={{ width: 360 }}
    />
  );
}

export default function MemberCardDemo() {
  const t = useTexts(texts);
  return (
    <Examples showsMarks>
      <Example title={t.till} note={t.tillNote} ground="desk" of={AtTheTill} />
      <Example
        title={t.programs}
        note={t.programsNote}
        ground="desk"
        of={JapanesePrograms}
      />
      <Example title={t.one} note={t.oneNote} of={OneCard} />
      <Example title={t.levels} of={Level} />
      <Example title={t.stamps} of={Stamps} />
      <Example title={t.formats} note={t.formatsNote} of={CodeFormat} />
      <Example title={t.codeNote} note={t.codeNoteNote} of={CodeNote} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <MemberCard
            defaultOpen
            name={t.shop}
            color="var(--color-success)"
            number="0000246813579"
            points={t.shopPoints}
            style={{ width: 300 }}
          />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <MemberCard
            name={t.shop}
            color="var(--color-success)"
            number="0000246813579"
            note="0000 2468 1357 9"
            style={{ width: 300 }}
          />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
