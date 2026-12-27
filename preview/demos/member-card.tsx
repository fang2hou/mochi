import {
  Clapperboard,
  Coffee,
  Croissant,
  Dumbbell,
  Link,
  Pill,
  Plane,
  Scissors,
  ShoppingBasket,
} from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { CardFace } from "../../registry/ui/card-face";
import { CardPattern } from "../../registry/ui/card-pattern";
import { Icon } from "../../registry/ui/icon";
import { MemberCard } from "../../registry/ui/member-card";
import { groupMemberNumber } from "../../registry/ui/member-number";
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
    addStamp: "スタンプを押す",
    newCard: "新しいカードを使う",
    codeChanges: "5分ごとに更新されます",
    market: "ヤオトモ",
    marketNote: "1月31日に120ポイント失効",
    drug: "セガワ薬局",
    drugNote: "毎月20日はポイント5倍",
    cinema: "東都シネマズ",
    cinemaLabel: "鑑賞本数",
    cinemaUnit: "本",
    cinemaNote: "あと2本で1本無料",
    bakery: "ベーカリー内田",
    bakeryNote: "スタンプ10個でパン1個無料",
    bakeryReady: "次回はパン1個無料",
    airline: "青葉航空マイレージ",
    airlineLabel: "ステータス対象マイル",
    airlineLevel: "シルバー",
    airlineNext: "ゴールド",
    airlineLeft: "11,800マイル",
    studio: "KOGA HAIR",
    studioLabel: "残り回数",
    studioUnit: "回",
    studioNote: "次回予約は1月16日 14:00",
    coffee: "三田村珈琲店",
    coffeeLabel: "残高",
    coffeeNote: "3,000円チャージでドリンク券1枚",
    prepaid: "回数券とチャージ残高",
    backgrounds: "背景",
    backgroundsNote:
      "backgroundにはCardPatternや任意の要素、画像のURLを指定できます。指定するとマークは小さいまま表示されます。",
    picture: "任意の画像を使う",
    pictureNote:
      "文字の背面で画像のトーンを抑えるため、文字の読みやすさが保たれます。",
    numberOnly: "カード番号",
    country: "JP",
    currency: "JPY",
    marketNumber: "2904718360527418",
    points: 1240,
    worth: 1240,
    drugNumber: "2906153827401965",
    drugPoints: 868,
    drugWorth: 868,
    cinemaNumber: "2907482059316240",
    cinemaCount: 4,
    visits: 3,
    coffeeNumber: "2903627485019372",
    stored: 2340,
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
    addStamp: "盖一个章",
    newCard: "换一张新卡",
    codeChanges: "每 5 分钟自动刷新",
    market: "民丰超市",
    marketNote: "300积分将于1月31日到期",
    drug: "九点咖啡",
    drugNote: "每周三会员第二杯半价",
    cinema: "东环影城",
    cinemaLabel: "剩余兑换券",
    cinemaUnit: "张",
    cinemaNote: "有效期至2027年3月31日",
    bakery: "陈记面包房",
    bakeryNote: "集满10个章送面包一个",
    bakeryReady: "已集满，下一个面包免费",
    airline: "鸿雁俱乐部",
    airlineLabel: "定级里程",
    airlineLevel: "银卡",
    airlineNext: "金卡",
    airlineLeft: "11,800里程",
    studio: "开练健身",
    studioLabel: "剩余次数",
    studioUnit: "次",
    studioNote: "有效期至2027年3月31日",
    coffee: "首艺造型",
    coffeeLabel: "余额",
    coffeeNote: "余额支付享8折",
    prepaid: "次卡与储值卡",
    backgrounds: "卡面背景",
    backgroundsNote:
      "background 支持 CardPattern、任意元素或图片地址，设置后标识会保持小尺寸。",
    picture: "自定义图片",
    pictureNote: "文字背后的图片会自动压暗，确保内容清晰可读。",
    numberOnly: "卡号",
    country: "CN",
    currency: "CNY",
    marketNumber: "2908610374925186",
    points: 2300,
    worth: 23,
    drugNumber: "2904173862059317",
    drugPoints: 865,
    drugWorth: 8.65,
    cinemaNumber: "2905029471836625",
    cinemaCount: 3,
    visits: 6,
    coffeeNumber: "2901746350928413",
    stored: 386,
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
    addStamp: "Add a stamp",
    newCard: "Start a new card",
    codeChanges: "Refreshes every 5 minutes",
    market: "Mabry's Market",
    marketNote: "200 points expire Jan 31",
    drug: "Sutton Drugs",
    drugNote: "$10 off at 1,000 points",
    cinema: "Harlow Cinemas",
    cinemaLabel: "Points balance",
    cinemaUnit: "pts",
    cinemaNote: "160 points to a free ticket",
    bakery: "9th St. Bakery",
    bakeryNote: "10 stamps for a free coffee",
    bakeryReady: "Next coffee is free",
    airline: "NorthAir Miles",
    airlineLabel: "Qualifying miles",
    airlineLevel: "Silver",
    airlineNext: "Gold",
    airlineLeft: "11,800 miles",
    studio: "Room 4 Pilates",
    studioLabel: "Remaining",
    studioUnit: "classes",
    studioNote: "Expires March 31, 2027",
    coffee: "Otis Coffee",
    coffeeLabel: "Balance",
    coffeeNote: "1 star per $1 spent",
    prepaid: "Visits and stored value",
    backgrounds: "Backgrounds",
    backgroundsNote:
      "background accepts a CardPattern, an element, or an image URL. The logo stays small.",
    picture: "Custom image",
    pictureNote: "Images are dimmed behind the text to keep it readable.",
    numberOnly: "Card number",
    country: "US",
    currency: "USD",
    marketNumber: "441820365517",
    points: 1240,
    worth: 12.4,
    drugNumber: "449073182640",
    drugPoints: 865,
    drugWorth: 8.65,
    cinemaNumber: "442516908374",
    cinemaCount: 340,
    visits: 6,
    coffeeNumber: "447360295181",
    stored: 18.4,
  },
});

function AtTheTill() {
  const t = useTexts(texts);
  const [card, setCard] = useState<string>();
  const country: string = t.country;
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
        value="market"
        name={t.market}
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number={t.marketNumber}
        points={t.points}
        worth={t.worth}
        currency={t.currency}
        note={t.marketNote}
      />
      <MemberCard
        value="drug"
        name={t.drug}
        mark={<Icon icon={country === "CN" ? Coffee : Pill} size={24} />}
        color="var(--color-ai)"
        number={t.drugNumber}
        points={t.drugPoints}
        {...(t.drugWorth > 0 && { worth: t.drugWorth })}
        currency={t.currency}
        note={t.drugNote}
      />
      <MemberCard
        value="cinema"
        name={t.cinema}
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number={t.cinemaNumber}
        points={t.cinemaCount}
        pointsLabel={t.cinemaLabel}
        unit={t.cinemaUnit}
        note={t.cinemaNote}
      />
      <MemberCard
        value="bakery"
        name={t.bakery}
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got: 7, of: 10 }}
        note={t.bakeryNote}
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
        number="290071385642017"
        points={1240}
      />
      <MemberCard
        value="d-point"
        name="dポイント"
        mark={<DPointMark />}
        number="290346918250734"
        points={386}
      />
      <MemberCard
        value="rakuten"
        name="楽天ポイント"
        mark={<RakutenPointMark />}
        number="2905681730294715"
        points={2050}
      />
      <MemberCard
        value="v-point"
        name="Vポイント"
        mark={<VPointMark />}
        number="2908317640592836"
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
      name={t.market}
      mark={<Icon icon={ShoppingBasket} size={24} />}
      color="var(--color-success)"
      number={t.marketNumber}
      points={t.points}
      worth={t.worth}
      currency={t.currency}
      note={t.marketNote}
      style={{ width: 360 }}
    />
  );
}

function Level() {
  const t = useTexts(texts);
  return (
    <MemberCard
      name={t.airline}
      mark={<Icon icon={Plane} size={24} />}
      level={t.airlineLevel}
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel={t.airlineLabel}
      next={{ name: t.airlineNext, left: t.airlineLeft, share: 0.764 }}
      style={{ width: 360 }}
    />
  );
}

function VisitsAndBalance() {
  const t = useTexts(texts);
  const country: string = t.country;
  return (
    <CardWallet defaultValue="studio" style={{ width: 360 }}>
      <MemberCard
        value="studio"
        name={t.studio}
        mark={<Icon icon={country === "JP" ? Scissors : Dumbbell} size={24} />}
        color="var(--color-series-5)"
        format="qr"
        number="29160483"
        points={t.visits}
        pointsLabel={t.studioLabel}
        unit={t.studioUnit}
        note={t.studioNote}
      />
      <MemberCard
        value="coffee"
        name={t.coffee}
        mark={<Icon icon={country === "CN" ? Scissors : Coffee} size={24} />}
        color="var(--color-warning)"
        number={t.coffeeNumber}
        balance={t.stored}
        currency={t.currency}
        pointsLabel={t.coffeeLabel}
        note={t.coffeeNote}
      />
    </CardWallet>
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
        name={t.bakery}
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got, of: 10 }}
        note={got === 10 ? t.bakeryReady : t.bakeryNote}
      />
    </div>
  );
}

function Backgrounds() {
  const t = useTexts(texts);
  const country: string = t.country;
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
        alignItems: "start",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <MemberCard
        background={<CardPattern kind="beans" />}
        name={country === "CN" ? t.drug : t.coffee}
        mark={<Icon icon={Coffee} size={24} />}
        color="var(--color-warning)"
        number={country === "CN" ? t.drugNumber : t.coffeeNumber}
        points={country === "CN" ? t.drugPoints : 12}
      />
      <MemberCard
        background={<CardPattern kind="leaves" />}
        name={t.market}
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number={t.marketNumber}
        points={t.points}
        worth={t.worth}
        currency={t.currency}
      />
      <MemberCard
        background={<CardPattern kind="waves" />}
        name={t.airline}
        mark={<Icon icon={Plane} size={24} />}
        level={t.airlineLevel}
        color="var(--color-series-4)"
        number="290481736"
        groups={[3, 3, 3]}
        points={38_200}
        pointsLabel={t.airlineLabel}
      />
      <MemberCard
        background={<CardPattern kind="seats" />}
        name={t.cinema}
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number={t.cinemaNumber}
        points={t.cinemaCount}
        pointsLabel={t.cinemaLabel}
        unit={t.cinemaUnit}
      />
      <MemberCard
        background={<CardPattern kind="sweets" />}
        name={t.bakery}
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        note={t.bakeryReady}
      />
    </div>
  );
}

const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 856 540"><path fill="skyblue" d="M0 0h856v540H0z"/><circle cx="668" cy="150" r="58" fill="lemonchiffon"/><path fill="steelblue" d="M300 400 520 170l90 96 74-70 172 190v154H300z"/><path fill="seagreen" d="M0 430q220-130 440-30t416-40v180H0z"/><path fill="darkgreen" d="M0 500q260-90 500-20t356-30v90H0z"/></svg>',
)}`;

function OwnPicture() {
  const t = useTexts(texts);
  return (
    <MemberCard
      background={picture}
      name={t.airline}
      mark={<Icon icon={Plane} size={24} />}
      level={t.airlineLevel}
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel={t.airlineLabel}
      next={{ name: t.airlineNext, left: t.airlineLeft, share: 0.764 }}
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
        name={t.market}
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number={t.marketNumber}
        points={t.points}
      />
      <MemberCard
        format="qr"
        defaultOpen
        name={t.market}
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number={t.marketNumber}
        points={t.points}
      />
    </Variants>
  );
}

function CodeNote() {
  const t = useTexts(texts);
  return (
    <MemberCard
      defaultOpen
      name={t.cinema}
      mark={<Icon icon={Clapperboard} size={24} />}
      color="var(--color-danger)"
      number={t.cinemaNumber}
      code={`M${t.cinemaNumber}7340`}
      codeNote={t.codeChanges}
      points={t.cinemaCount}
      pointsLabel={t.cinemaLabel}
      unit={t.cinemaUnit}
      style={{ width: 360 }}
    />
  );
}

function NumberAlone() {
  const t = useTexts(texts);
  return (
    <CardFace color="var(--color-success)" style={{ width: 300 }}>
      <span
        style={{
          position: "absolute",
          inset: "var(--space-10)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <strong>{t.market}</strong>
        <span>
          <span style={{ display: "block", fontSize: "var(--text-label)" }}>
            {t.numberOnly}
          </span>
          <span className="ui-tabular">
            {groupMemberNumber(t.marketNumber)}
          </span>
        </span>
      </span>
    </CardFace>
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
      <Example title={t.prepaid} ground="desk" of={VisitsAndBalance} />
      <Example title={t.stamps} of={Stamps} />
      <Example
        title={t.backgrounds}
        note={t.backgroundsNote}
        of={Backgrounds}
      />
      <Example title={t.picture} note={t.pictureNote} of={OwnPicture} />
      <Example title={t.formats} note={t.formatsNote} of={CodeFormat} />
      <Example title={t.codeNote} note={t.codeNoteNote} of={CodeNote} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <MemberCard
            defaultOpen
            name={t.market}
            mark={<Icon icon={ShoppingBasket} size={24} />}
            color="var(--color-success)"
            number={t.marketNumber}
            points={t.points}
            style={{ width: 300 }}
          />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <NumberAlone />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
