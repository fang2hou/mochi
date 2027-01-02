var e={texts:{basic:`기본`,row:`가로 배열`,withText:`설명 포함`,cards:`카드형`,cardsNote:``,oneDisabled:`특정 항목 비활성화`,disabled:`비활성화`,scene:`배송 방법 선택`,fee:`배송비`,free:`무료`,yen:`₩3,000`,range:`알림 범위`,all:`모든 업데이트`,mine:`멘션과 내 글의 답변만`,none:`받지 않음`,digest:`하루 한 번 요약 알림`,language:`언어`,delivery:`배송 방법`,standard:`일반 배송`,standardNote:`영업일 기준 3일에서 5일 안에 도착하며 무료입니다.`,express:`빠른 배송`,expressNote:`다음 영업일에 도착하며 배송비는 3,000원입니다.`,pickup:`매장 직접 수령`,pickupNote:`준비가 완료되면 이메일로 바로 안내해 드립니다.`,tiles:`사이즈`,tilesNote:`gone을 지정하면 품절된 옵션도 숨기지 않고 표시합니다.`,size:`사이즈`,restock:`5월 재입고`,fewLeft:`2개 남음`,colours:`색상`,coloursNote:`swatch에는 모든 CSS 배경을 사용할 수 있으며 옆의 이름으로 색상을 설명합니다.`,colour:`색상`,sage:`세이지`,clay:`테라코타`,oat:`오트밀`,stripe:`블루 스트라이프`,times:`예약 시간`,time:`시작 시간`,seats3:`3석`,seats1:`1석`,full:`마감`,differences:`현재 선택과 비교`,differencesNote:`선택된 항목을 기준으로 차이를 계산해 넘기면 다른 카드를 누를 때마다 기준이 함께 바뀝니다.`,reasons:`추천 이유가 있는 제안`,reasonsNote:`reason 앞에는 에이전트 아이콘이 붙습니다. 추천 표시는 최대 한 곳에만 두세요.`,train:`부산행 열차`,arrives:`11:59 도착`,arrivesLater:`12:29 도착`,earlier:`30분 일찍`,later:`30분 늦게`,cheaper:`−₩5,000`,dearer:`+₩5,000`,proposals:`추천 시간`,tuesday:`1월 26일 화요일`,wednesday:`1월 27일 수요일`,best:`모두 비어 있고 오전 9시 이전 일정 없음`,straight:`모두 비어 있음, 지훈 님은 앞 회의 직후 참석`,sendTo:`배송지`,sendToNote:`목록에 없는 항목을 고르는 타일에는 other를 지정하세요. 한 줄에 혼자 남으면 전체 너비를 차지합니다.`,home:`집`,homeAddress:`서울특별시 마포구 성미산로 42, 302호`,friend:`지은`,friendAddress:`경기도 성남시 분당구 정자일로 156, 804호`,otherAddress:`새 배송지 입력`,amount:`금액`,sums:[1e4,3e4,5e4,1e5],currency:`KRW`},code:{basic:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Basic() {
  return (
    <RadioGroup defaultValue="all" aria-label="알림 범위">
      <FormControlLabel control={<Radio value="all" />}>
        모든 업데이트
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        멘션과 내 글의 답변만
      </FormControlLabel>
      <FormControlLabel control={<Radio value="none" />}>
        받지 않음
      </FormControlLabel>
    </RadioGroup>
  );
}`,"in-row":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function InRow() {
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label="언어"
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
}`,"with-description":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function WithDescription() {
  return (
    <RadioGroup defaultValue="standard" aria-label="배송 방법">
      <FormControlLabel
        control={<Radio value="standard" />}
        description="영업일 기준 3일에서 5일 안에 도착하며 무료입니다."
      >
        일반 배송
      </FormControlLabel>
      <FormControlLabel
        control={<Radio value="express" />}
        description="다음 영업일에 도착하며 배송비는 3,000원입니다."
      >
        빠른 배송
      </FormControlLabel>
    </RadioGroup>
  );
}`,cards:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Cards() {
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label="배송 방법"
      style={{ width: 420 }}
    >
      <FormControlLabel
        card
        control={<Radio value="standard" />}
        description="영업일 기준 3일에서 5일 안에 도착하며 무료입니다."
      >
        일반 배송
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="express" />}
        description="다음 영업일에 도착하며 배송비는 3,000원입니다."
      >
        빠른 배송
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="pickup" />}
        description="준비가 완료되면 이메일로 바로 안내해 드립니다."
      >
        매장 직접 수령
      </FormControlLabel>
    </RadioGroup>
  );
}`,sizes:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Sizes() {
  return (
    <RadioGroup defaultValue="m" aria-label="사이즈" style={{ width: 340 }}>
      <RadioTile value="xs">XS</RadioTile>
      <RadioTile value="s">S</RadioTile>
      <RadioTile value="m">M</RadioTile>
      <RadioTile value="l" gone>
        L
      </RadioTile>
    </RadioGroup>
  );
}`,colors:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Colors() {
  return (
    <RadioGroup defaultValue="sage" aria-label="색상" style={{ width: 340 }}>
      <RadioTile value="sage" swatch="#a9b9a0">
        세이지
      </RadioTile>
      <RadioTile value="clay" swatch="#a9573c">
        테라코타
      </RadioTile>
      <RadioTile value="oat" swatch="#f4eee0">
        오트밀
      </RadioTile>
      <RadioTile
        value="stripe"
        swatch="repeating-linear-gradient(90deg, #2f4a6d 0 3px, #ffffff 3px 6px)"
      >
        블루 스트라이프
      </RadioTile>
    </RadioGroup>
  );
}`,times:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Times() {
  return (
    <RadioGroup
      defaultValue="10:30"
      aria-label="시작 시간"
      style={{ width: 420 }}
    >
      <RadioTile value="09:00" gone="마감">
        9:00
      </RadioTile>
      <RadioTile value="10:30" note="3석">
        10:30
      </RadioTile>
      <RadioTile value="13:00" note="1석">
        13:00
      </RadioTile>
      <RadioTile value="14:30">14:30</RadioTile>
      <RadioTile value="16:00">16:00</RadioTile>
      <RadioTile value="17:30" note="3석">
        17:30
      </RadioTile>
    </RadioGroup>
  );
}`,amounts:`import { formatMoney } from "./ui/money-format";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { useUiLocale } from "./ui/ui-text";

export function Amounts() {
  const locale = useUiLocale();
  return (
    <RadioGroup defaultValue={30000} aria-label="금액" style={{ width: 420 }}>
      {[10000, 30000, 50000, 100000].map((sum) => (
        <RadioTile key={sum} value={sum}>
          {formatMoney(sum, { currency: "KRW", locale, short: true })}
        </RadioTile>
      ))}
    </RadioGroup>
  );
}`,addresses:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Addresses() {
  return (
    <RadioGroup defaultValue="home" aria-label="배송지" style={{ width: 400 }}>
      <RadioTile value="home" note="서울특별시 마포구 성미산로 42, 302호">
        집
      </RadioTile>
      <RadioTile value="friend" note="경기도 성남시 분당구 정자일로 156, 804호">
        지은
      </RadioTile>
      <RadioTile value="other" other>
        새 배송지 입력
      </RadioTile>
    </RadioGroup>
  );
}`,differences:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Differences() {
  return (
    <RadioGroup
      defaultValue="9:33"
      aria-label="부산행 열차"
      style={{ width: 400 }}
    >
      <RadioTile
        value="9:33"
        note="11:59 도착"
        differences={["30분 일찍", "−₩5,000"]}
      >
        09:33
      </RadioTile>
      <RadioTile
        value="10:03"
        note="12:29 도착"
        differences={["30분 늦게", "+₩5,000"]}
      >
        10:03
      </RadioTile>
    </RadioGroup>
  );
}`,reasons:`import { RadioGroup, RadioTile } from "./ui/radio-group";

export function Reasons() {
  return (
    <RadioGroup
      defaultValue="tuesday"
      aria-label="추천 시간"
      style={{ width: 480 }}
    >
      <RadioTile
        value="tuesday"
        note="1월 26일 화요일"
        reason="모두 비어 있고 오전 9시 이전 일정 없음"
        recommended
      >
        17:00–18:00
      </RadioTile>
      <RadioTile
        value="wednesday"
        note="1월 27일 수요일"
        reason="모두 비어 있음, 지훈 님은 앞 회의 직후 참석"
      >
        17:00–18:00
      </RadioTile>
    </RadioGroup>
  );
}`,"one-disabled":`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function OneDisabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="알림 범위">
      <FormControlLabel control={<Radio value="all" />}>
        모든 업데이트
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        멘션과 내 글의 답변만
      </FormControlLabel>
      <FormControlLabel control={<Radio value="digest" disabled />}>
        하루 한 번 요약 알림
      </FormControlLabel>
    </RadioGroup>
  );
}`,disabled:`import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Disabled() {
  return (
    <RadioGroup defaultValue="all" aria-label="알림 범위" disabled>
      <FormControlLabel control={<Radio value="all" />}>
        모든 업데이트
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        멘션과 내 글의 답변만
      </FormControlLabel>
    </RadioGroup>
  );
}`,delivery:`import { useState } from "react";
import { FormControlLabel } from "./ui/form-control-label";
import { Radio, RadioGroup } from "./ui/radio-group";

export function Delivery() {
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label="배송 방법"
      >
        <FormControlLabel card control={<Radio value="standard" />}>
          일반 배송
        </FormControlLabel>
        <FormControlLabel card control={<Radio value="express" />}>
          빠른 배송
        </FormControlLabel>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>배송비</span>
        <strong>{delivery === "express" ? "₩3,000" : "무료"}</strong>
      </div>
    </div>
  );
}`}};export{e as default};