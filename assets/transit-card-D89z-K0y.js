var e={texts:{basic:`기본 사용법`,trip:`이동 경로`,tripNote:`이동 중일 때는 도착역인 to를 비워 둡니다.`,gate:`개찰구 태그`,gateNote:`단말기가 반환하는 상태를 state에 연결합니다.`,touch:`태그`,enter:`승차`,exit:`하차`,ready:`카드를 대 주세요`,welcome:`어서 오세요`,reading:`떼지 마세요`,goodbye:`감사합니다`,low:`잔액이 부족합니다`,lowNote:`충전해 주세요`,topUp:`충전`,topUpNote:`충전 후 잔액이 most를 넘는 금액은 선택할 수 없습니다.`,topUpButton:`충전하기`,trips:`이용 내역`,custom:`이름, 색상, 마크 지정`,customNote:`바탕색과 글자색은 color를 기준으로 대비를 맞춰 계산됩니다.`,customName:`한강선`,wallet:`앱 화면`,currency:`KRW`,balance:18500,fare:1550,sums:[1e4,2e4,3e4,5e4],most:1e5,from:`시청`,to:`을지로입구`,third:`을지로3가`,shop:`역내 편의점`,shopPaid:3200,secondFare:1550,toppedUp:2e4},code:{basic:`import { TransitCard } from "./ui/transit-card";

export function Basic() {
  return <TransitCard balance={18500} currency="KRW" style={{ width: 340 }} />;
}`,trip:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";

export function Trip() {
  const [touches, setTouches] = useState(0);
  const arrived = touches % 2 === 1;
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button tone="secondary" onClick={() => setTouches(touches + 1)}>
        {arrived ? "승차" : "하차"}
      </Button>
      <TransitCard
        balance={18500 - 1550 * Math.ceil(touches / 2)}
        currency="KRW"
        trip={arrived ? { from: "시청", to: "을지로입구" } : { from: "시청" }}
        style={{ width: 340 }}
      />
    </div>
  );
}`,gate:`import { useState } from "react";
import { Button } from "./ui/button";
import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Gate() {
  const [state, setState] = useState<"closed" | "touching" | "open">("closed");
  const [touches, setTouches] = useState(0);
  const inside = touches % 2 === 1;
  const saying = {
    closed: "카드를 대 주세요",
    touching: "떼지 마세요",
    open: inside ? "어서 오세요" : "감사합니다",
  };
  const touch = () => {
    setState("touching");
    setTimeout(() => {
      setTouches(touches + 1);
      setState("open");
    }, 420);
    setTimeout(() => setState("closed"), 3200);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <Button
        tone="primary"
        disabled={state !== "closed"}
        focusableWhenDisabled
        onClick={touch}
      >
        태그
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={18500 - 1550 * Math.floor(touches / 2)}
          currency="KRW"
          {...(touches > 0 && {
            trip: inside
              ? { from: "시청" }
              : { from: "시청", to: "을지로입구" },
          })}
          tilt={false}
        />
      </TransitGate>
    </div>
  );
}`,refused:`import { TransitCard } from "./ui/transit-card";
import { TransitGate } from "./ui/transit-gate";

export function Refused() {
  return (
    <TransitGate
      state="refused"
      text="잔액이 부족합니다"
      note="충전해 주세요"
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency="KRW" tilt={false} />
    </TransitGate>
  );
}`,"top-up":`import { useState } from "react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { TransitCard, TransitTopUp } from "./ui/transit-card";

export function TopUp() {
  const [balance, setBalance] = useState(18500);
  const [sum, setSum] = useState(20000);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency="KRW" />
      <TransitTopUp
        sums={[10000, 20000, 30000, 50000]}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={100000}
        currency="KRW"
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > 100000}
          onClick={() => void run(pay)}
        >
          충전하기
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}`,trips:`import { TransitTrips } from "./ui/transit-card";

export function Trips() {
  return (
    <TransitTrips
      currency="KRW"
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: "시청",
          to: "을지로입구",
          at: Date.UTC(2026, 11, 18, 3),
          amount: -1550,
        },
        {
          id: "3",
          kind: "shop",
          from: "역내 편의점",
          at: Date.UTC(2026, 11, 17, 3),
          amount: -3200,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: 20000,
        },
        {
          id: "1",
          kind: "ride",
          from: "을지로입구",
          to: "을지로3가",
          at: Date.UTC(2026, 11, 16, 3),
          amount: -1550,
        },
      ]}
    />
  );
}`,"custom-look":`import { Anchor } from "lucide-react";
import { Icon } from "./ui/icon";
import { TransitCard } from "./ui/transit-card";

export function CustomLook() {
  return (
    <TransitCard
      name="한강선"
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={18500}
      currency="KRW"
      trip={{ from: "시청", to: "을지로입구" }}
      style={{ width: 340 }}
    />
  );
}`,"in-app":`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Separator } from "./ui/separator";
import { TransitCard, TransitTrips } from "./ui/transit-card";

export function InApp() {
  return (
    <Card style={{ width: 380 }}>
      <TransitCard
        balance={18500}
        currency="KRW"
        trip={{ from: "시청", to: "을지로입구" }}
      />
      <Button tone="primary">충전하기</Button>
      <Separator />
      <TransitTrips
        currency="KRW"
        entries={[
          {
            id: "2",
            kind: "ride",
            from: "시청",
            to: "을지로입구",
            at: Date.UTC(2026, 11, 18, 3),
            amount: -1550,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: 20000,
          },
        ]}
      />
    </Card>
  );
}`}};export{e as default};