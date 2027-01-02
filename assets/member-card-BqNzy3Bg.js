var e={texts:{till:`櫃檯結帳`,tillNote:`每張會員卡都要設定 value。按 Escape 或再點一下可收起，條碼展開時螢幕會保持常亮。`,programs:`日本點數卡`,programsNote:`品牌標誌載入自 point-marks；因實體卡面設計受版權保護，卡片本身維持素面。`,one:`單張會員卡`,oneNote:`加上 defaultOpen 可預設展開條碼，點一下卡號即可複製。`,levels:`會員等級與升等進度`,stamps:`集章卡`,formats:`條碼與 QR Code`,formatsNote:`條碼為 Code 128 格式，僅支援英文字母與數字。`,codeNote:`掃描值與顯示卡號不同`,codeNoteNote:`code 設定實際掃描的值，number 設定畫面上顯示與複製的卡號。`,advice:`保留卡面資訊`,adviceDo:`店員一眼就能認出是哪張會員卡，直接掃描旁邊的條碼。`,adviceDont:`只顯示卡號時，店員還得手動輸入。`,link:`綁定會員卡`,addStamp:`蓋一個章`,newCard:`換一張新卡`,codeChanges:`每 5 分鐘自動更新`,market:`惠家超市`,marketNote:`50點將於1月31日到期`,drug:`品康藥妝`,drugNote:`每月8日點數5倍送`,cinema:`敦南影城`,cinemaLabel:`已看電影`,cinemaUnit:`部`,cinemaNote:`再看2部送免費電影票`,bakery:`許家麵包坊`,bakeryNote:`集滿10點可換免費麵包`,bakeryReady:`已集滿，下個麵包免費`,airline:`宇信航空哩程計畫`,airlineLabel:`卡籍哩程`,airlineLevel:`銀卡`,airlineNext:`金卡`,airlineLeft:`11,800哩`,studio:`好動體能教室`,studioLabel:`剩餘堂數`,studioUnit:`堂`,studioNote:`有效期限至2027年3月31日`,coffee:`安提咖啡`,coffeeLabel:`儲值餘額`,coffeeNote:`儲值滿500元送咖啡一杯`,prepaid:`計次與儲值`,backgrounds:`卡片背景`,backgroundsNote:`background 可傳入 CardPattern、任意元素或圖片網址，設定後標誌會維持小尺寸。`,picture:`自訂圖片`,pictureNote:`文字後方的圖片會自動壓暗，確保內容清晰易讀。`,numberOnly:`卡號`,country:`TW`,currency:`TWD`,marketNumber:`2904182760395514`,points:320,worth:320,drugNumber:`2907351846209758`,drugPoints:86,drugWorth:86,cinemaNumber:`2902864017539461`,cinemaCount:4,visits:6,coffeeNumber:`2905513928407166`,stored:460},code:{"at-the-till":`import {
  Clapperboard,
  Coffee,
  Croissant,
  Link,
  Pill,
  ShoppingBasket,
} from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";
import { CardWallet } from "./ui/till-card";

export function AtTheTill() {
  const [card, setCard] = useState<string>();
  const country: string = "TW";
  return (
    <CardWallet
      value={card}
      onValueChange={setCard}
      style={{ width: 360 }}
      action={
        <Button tone="plain" leading={<Icon icon={Link} size={16} />}>
          綁定會員卡
        </Button>
      }
    >
      <MemberCard
        value="market"
        name="惠家超市"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2904182760395514"
        points={320}
        worth={320}
        currency="TWD"
        note="50點將於1月31日到期"
      />
      <MemberCard
        value="drug"
        name="品康藥妝"
        mark={<Icon icon={country === "CN" ? Coffee : Pill} size={24} />}
        color="var(--color-ai)"
        number="2907351846209758"
        points={86}
        {...(86 > 0 && { worth: 86 })}
        currency="TWD"
        note="每月8日點數5倍送"
      />
      <MemberCard
        value="cinema"
        name="敦南影城"
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number="2902864017539461"
        points={4}
        pointsLabel="已看電影"
        unit="部"
        note="再看2部送免費電影票"
      />
      <MemberCard
        value="bakery"
        name="許家麵包坊"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got: 7, of: 10 }}
        note="集滿10點可換免費麵包"
      />
    </CardWallet>
  );
}`,"japanese-programs":`import { MemberCard } from "./ui/member-card";
import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "./ui/point-marks";
import { CardWallet } from "./ui/till-card";

export function JapanesePrograms() {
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
}`,"one-card":`import { ShoppingBasket } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function OneCard() {
  return (
    <MemberCard
      defaultOpen
      name="惠家超市"
      mark={<Icon icon={ShoppingBasket} size={24} />}
      color="var(--color-success)"
      number="2904182760395514"
      points={320}
      worth={320}
      currency="TWD"
      note="50點將於1月31日到期"
      style={{ width: 360 }}
    />
  );
}`,level:`import { Plane } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Level() {
  return (
    <MemberCard
      name="宇信航空哩程計畫"
      mark={<Icon icon={Plane} size={24} />}
      level="銀卡"
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel="卡籍哩程"
      next={{ name: "金卡", left: "11,800哩", share: 0.764 }}
      style={{ width: 360 }}
    />
  );
}`,"visits-and-balance":`import { Coffee, Dumbbell, Scissors } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";
import { CardWallet } from "./ui/till-card";

export function VisitsAndBalance() {
  const country: string = "TW";
  return (
    <CardWallet defaultValue="studio" style={{ width: 360 }}>
      <MemberCard
        value="studio"
        name="好動體能教室"
        mark={<Icon icon={country === "JP" ? Scissors : Dumbbell} size={24} />}
        color="var(--color-series-5)"
        format="qr"
        number="29160483"
        points={6}
        pointsLabel="剩餘堂數"
        unit="堂"
        note="有效期限至2027年3月31日"
      />
      <MemberCard
        value="coffee"
        name="安提咖啡"
        mark={<Icon icon={country === "CN" ? Scissors : Coffee} size={24} />}
        color="var(--color-warning)"
        number="2905513928407166"
        balance={460}
        currency="TWD"
        pointsLabel="儲值餘額"
        note="儲值滿500元送咖啡一杯"
      />
    </CardWallet>
  );
}`,stamps:`import { Croissant } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Stamps() {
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
        {got === 10 ? "換一張新卡" : "蓋一個章"}
      </Button>
      <MemberCard
        name="許家麵包坊"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got, of: 10 }}
        note={got === 10 ? "已集滿，下個麵包免費" : "集滿10點可換免費麵包"}
      />
    </div>
  );
}`,backgrounds:`import {
  Clapperboard,
  Coffee,
  Croissant,
  Plane,
  ShoppingBasket,
} from "lucide-react";
import { CardPattern } from "./ui/card-pattern";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Backgrounds() {
  const country: string = "TW";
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
        name={country === "CN" ? "品康藥妝" : "安提咖啡"}
        mark={<Icon icon={Coffee} size={24} />}
        color="var(--color-warning)"
        number={country === "CN" ? "2907351846209758" : "2905513928407166"}
        points={country === "CN" ? 86 : 12}
      />
      <MemberCard
        background={<CardPattern kind="leaves" />}
        name="惠家超市"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2904182760395514"
        points={320}
        worth={320}
        currency="TWD"
      />
      <MemberCard
        background={<CardPattern kind="waves" />}
        name="宇信航空哩程計畫"
        mark={<Icon icon={Plane} size={24} />}
        level="銀卡"
        color="var(--color-series-4)"
        number="290481736"
        groups={[3, 3, 3]}
        points={38_200}
        pointsLabel="卡籍哩程"
      />
      <MemberCard
        background={<CardPattern kind="seats" />}
        name="敦南影城"
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number="2902864017539461"
        points={4}
        pointsLabel="已看電影"
        unit="部"
      />
      <MemberCard
        background={<CardPattern kind="sweets" />}
        name="許家麵包坊"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        note="已集滿，下個麵包免費"
      />
    </div>
  );
}`,"own-picture":`import { Plane } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

const picture = \`data:image/svg+xml,\${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 856 540"><path fill="skyblue" d="M0 0h856v540H0z"/><circle cx="668" cy="150" r="58" fill="lemonchiffon"/><path fill="steelblue" d="M300 400 520 170l90 96 74-70 172 190v154H300z"/><path fill="seagreen" d="M0 430q220-130 440-30t416-40v180H0z"/><path fill="darkgreen" d="M0 500q260-90 500-20t356-30v90H0z"/></svg>',
)}\`;

export function OwnPicture() {
  return (
    <MemberCard
      background={picture}
      name="宇信航空哩程計畫"
      mark={<Icon icon={Plane} size={24} />}
      level="銀卡"
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel="卡籍哩程"
      next={{ name: "金卡", left: "11,800哩", share: 0.764 }}
      style={{ width: 360 }}
    />
  );
}`,"code-format":`import { ShoppingBasket } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function CodeFormat() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MemberCard
        format="bar"
        defaultOpen
        name="惠家超市"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2904182760395514"
        points={320}
      />
      <MemberCard
        format="qr"
        defaultOpen
        name="惠家超市"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2904182760395514"
        points={320}
      />
    </div>
  );
}`,"code-note":`import { Clapperboard } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function CodeNote() {
  return (
    <MemberCard
      defaultOpen
      name="敦南影城"
      mark={<Icon icon={Clapperboard} size={24} />}
      color="var(--color-danger)"
      number="2902864017539461"
      code={\`M\${"2902864017539461"}7340\`}
      codeNote="每 5 分鐘自動更新"
      points={4}
      pointsLabel="已看電影"
      unit="部"
      style={{ width: 360 }}
    />
  );
}`}};export{e as default};