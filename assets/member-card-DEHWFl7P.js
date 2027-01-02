var e={texts:{till:`계산대에서`,tillNote:`카드마다 value를 지정합니다. Escape 키를 누르거나 카드를 다시 누르면 들어가며, 코드가 열려 있는 동안에는 화면이 꺼지지 않습니다.`,programs:`일본의 포인트 서비스`,programsNote:`로고는 point-marks에서 가져오며, 실제 카드 디자인은 보호되므로 카드 바탕은 단순하게 표시합니다.`,one:`카드 한 장`,oneNote:`defaultOpen을 켜면 처음부터 코드가 펼쳐집니다. 번호를 누르면 복사됩니다.`,levels:`등급과 진행률`,stamps:`스탬프`,formats:`바코드와 QR 코드`,formatsNote:`바코드는 Code 128 규격이며 영문자와 숫자만 넣을 수 있습니다.`,codeNote:`표시 번호와 다른 스캔 코드`,codeNoteNote:`스캔할 값은 code로, 화면에 보여 주고 복사할 값은 number로 넘깁니다.`,advice:`카드 정보 함께 보여 주기`,adviceDo:`직원이 어떤 멤버십 카드인지 한눈에 알아보고 바로 코드를 스캔할 수 있습니다.`,adviceDont:`번호만 있으면 직원이 직접 손으로 입력해야 합니다.`,link:`카드 연동`,addStamp:`스탬프 찍기`,newCard:`새 카드 시작`,codeChanges:`5분마다 갱신됨`,market:`태성마트`,marketNote:`1월 31일 500P 소멸 예정`,drug:`코스모아`,drugNote:`매주 수요일 포인트 2배 적립`,cinema:`센트럴시네마`,cinemaLabel:`올해 관람`,cinemaUnit:`편`,cinemaNote:`VIP 승급까지 2편 남음`,bakery:`박기태과자점`,bakeryNote:`10개 모으면 식빵 1개 무료`,bakeryReady:`다음 구매 시 식빵 1개 무료`,airline:`대양항공 패스`,airlineLabel:`승급 대상 마일`,airlineLevel:`실버`,airlineNext:`골드`,airlineLeft:`11,800마일`,studio:`바른몸필라테스`,studioLabel:`남은 횟수`,studioUnit:`회`,studioNote:`2027년 3월 31일까지 유효`,coffee:`브릭커피`,coffeeLabel:`잔액`,coffeeNote:`결제 시 음료당 별 1개 적립`,prepaid:`횟수권과 선불카드`,backgrounds:`배경`,backgroundsNote:`background에는 CardPattern이나 요소, 이미지 주소를 넣을 수 있습니다. 이때 마크는 작게 유지됩니다.`,picture:`사진 배경`,pictureNote:`글자 뒤쪽은 이미지 톤이 낮아져 텍스트가 또렷하게 읽힙니다.`,numberOnly:`카드 번호`,country:`KR`,currency:`KRW`,marketNumber:`2906284017359462`,points:3200,worth:3200,drugNumber:`2903915748206637`,drugPoints:1850,drugWorth:1850,cinemaNumber:`2908407261953841`,cinemaCount:8,visits:6,coffeeNumber:`2902658390174925`,stored:23500},code:{"at-the-till":`import {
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
  const country: string = "KR";
  return (
    <CardWallet
      value={card}
      onValueChange={setCard}
      style={{ width: 360 }}
      action={
        <Button tone="plain" leading={<Icon icon={Link} size={16} />}>
          카드 연동
        </Button>
      }
    >
      <MemberCard
        value="market"
        name="태성마트"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2906284017359462"
        points={3200}
        worth={3200}
        currency="KRW"
        note="1월 31일 500P 소멸 예정"
      />
      <MemberCard
        value="drug"
        name="코스모아"
        mark={<Icon icon={country === "CN" ? Coffee : Pill} size={24} />}
        color="var(--color-ai)"
        number="2903915748206637"
        points={1850}
        {...(1850 > 0 && { worth: 1850 })}
        currency="KRW"
        note="매주 수요일 포인트 2배 적립"
      />
      <MemberCard
        value="cinema"
        name="센트럴시네마"
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number="2908407261953841"
        points={8}
        pointsLabel="올해 관람"
        unit="편"
        note="VIP 승급까지 2편 남음"
      />
      <MemberCard
        value="bakery"
        name="박기태과자점"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got: 7, of: 10 }}
        note="10개 모으면 식빵 1개 무료"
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
      name="태성마트"
      mark={<Icon icon={ShoppingBasket} size={24} />}
      color="var(--color-success)"
      number="2906284017359462"
      points={3200}
      worth={3200}
      currency="KRW"
      note="1월 31일 500P 소멸 예정"
      style={{ width: 360 }}
    />
  );
}`,level:`import { Plane } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";

export function Level() {
  return (
    <MemberCard
      name="대양항공 패스"
      mark={<Icon icon={Plane} size={24} />}
      level="실버"
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel="승급 대상 마일"
      next={{ name: "골드", left: "11,800마일", share: 0.764 }}
      style={{ width: 360 }}
    />
  );
}`,"visits-and-balance":`import { Coffee, Dumbbell, Scissors } from "lucide-react";
import { Icon } from "./ui/icon";
import { MemberCard } from "./ui/member-card";
import { CardWallet } from "./ui/till-card";

export function VisitsAndBalance() {
  const country: string = "KR";
  return (
    <CardWallet defaultValue="studio" style={{ width: 360 }}>
      <MemberCard
        value="studio"
        name="바른몸필라테스"
        mark={<Icon icon={country === "JP" ? Scissors : Dumbbell} size={24} />}
        color="var(--color-series-5)"
        format="qr"
        number="29160483"
        points={6}
        pointsLabel="남은 횟수"
        unit="회"
        note="2027년 3월 31일까지 유효"
      />
      <MemberCard
        value="coffee"
        name="브릭커피"
        mark={<Icon icon={country === "CN" ? Scissors : Coffee} size={24} />}
        color="var(--color-warning)"
        number="2902658390174925"
        balance={23500}
        currency="KRW"
        pointsLabel="잔액"
        note="결제 시 음료당 별 1개 적립"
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
        {got === 10 ? "새 카드 시작" : "스탬프 찍기"}
      </Button>
      <MemberCard
        name="박기태과자점"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        stamps={{ got, of: 10 }}
        note={
          got === 10
            ? "다음 구매 시 식빵 1개 무료"
            : "10개 모으면 식빵 1개 무료"
        }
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
  const country: string = "KR";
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
        name={country === "CN" ? "코스모아" : "브릭커피"}
        mark={<Icon icon={Coffee} size={24} />}
        color="var(--color-warning)"
        number={country === "CN" ? "2903915748206637" : "2902658390174925"}
        points={country === "CN" ? 1850 : 12}
      />
      <MemberCard
        background={<CardPattern kind="leaves" />}
        name="태성마트"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2906284017359462"
        points={3200}
        worth={3200}
        currency="KRW"
      />
      <MemberCard
        background={<CardPattern kind="waves" />}
        name="대양항공 패스"
        mark={<Icon icon={Plane} size={24} />}
        level="실버"
        color="var(--color-series-4)"
        number="290481736"
        groups={[3, 3, 3]}
        points={38_200}
        pointsLabel="승급 대상 마일"
      />
      <MemberCard
        background={<CardPattern kind="seats" />}
        name="센트럴시네마"
        mark={<Icon icon={Clapperboard} size={24} />}
        color="var(--color-danger)"
        number="2908407261953841"
        points={8}
        pointsLabel="올해 관람"
        unit="편"
      />
      <MemberCard
        background={<CardPattern kind="sweets" />}
        name="박기태과자점"
        mark={<Icon icon={Croissant} size={24} />}
        color="var(--color-accent-fill)"
        format="qr"
        number="29405182"
        note="다음 구매 시 식빵 1개 무료"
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
      name="대양항공 패스"
      mark={<Icon icon={Plane} size={24} />}
      level="실버"
      color="var(--color-series-4)"
      number="290481736"
      groups={[3, 3, 3]}
      points={38_200}
      pointsLabel="승급 대상 마일"
      next={{ name: "골드", left: "11,800마일", share: 0.764 }}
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
        name="태성마트"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2906284017359462"
        points={3200}
      />
      <MemberCard
        format="qr"
        defaultOpen
        name="태성마트"
        mark={<Icon icon={ShoppingBasket} size={24} />}
        color="var(--color-success)"
        number="2906284017359462"
        points={3200}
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
      name="센트럴시네마"
      mark={<Icon icon={Clapperboard} size={24} />}
      color="var(--color-danger)"
      number="2908407261953841"
      code={\`M\${"2908407261953841"}7340\`}
      codeNote="5분마다 갱신됨"
      points={8}
      pointsLabel="올해 관람"
      unit="편"
      style={{ width: 360 }}
    />
  );
}`}};export{e as default};