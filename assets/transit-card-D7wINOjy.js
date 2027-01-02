var e={texts:{basic:`基本用法`,trip:`搭乘行程`,tripNote:`尚未出站時省略 to，即代表仍在搭乘中。`,gate:`進出閘門`,gateNote:`依讀卡機回傳的狀態設定 state。`,touch:`感應`,enter:`進站`,exit:`出站`,ready:`請感應票卡`,welcome:`歡迎搭乘`,reading:`請勿移開票卡`,goodbye:`謝謝搭乘`,low:`餘額不足`,lowNote:`請先加值`,topUp:`加值`,topUpNote:`加值後若超過上限 most，該金額即無法選取。`,topUpButton:`加值`,trips:`近期紀錄`,custom:`自訂名稱、顏色與標誌`,customNote:`卡面底色與文字顏色皆由 color 推算，確保清晰易讀。`,customName:`濱海線`,wallet:`在 App 中使用`,currency:`TWD`,balance:380,fare:20,sums:[100,200,500,1e3],most:1e4,from:`忠孝復興`,to:`忠孝敦化`,third:`國父紀念館`,shop:`站內超商`,shopPaid:65,secondFare:20,toppedUp:500},code:{basic:`import { TransitCard } from "./ui/transit-card";

export function Basic() {
  return <TransitCard balance={380} currency="TWD" style={{ width: 340 }} />;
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
        {arrived ? "進站" : "出站"}
      </Button>
      <TransitCard
        balance={380 - 20 * Math.ceil(touches / 2)}
        currency="TWD"
        trip={
          arrived ? { from: "忠孝復興", to: "忠孝敦化" } : { from: "忠孝復興" }
        }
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
    closed: "請感應票卡",
    touching: "請勿移開票卡",
    open: inside ? "歡迎搭乘" : "謝謝搭乘",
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
        感應
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={380 - 20 * Math.floor(touches / 2)}
          currency="TWD"
          {...(touches > 0 && {
            trip: inside
              ? { from: "忠孝復興" }
              : { from: "忠孝復興", to: "忠孝敦化" },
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
      text="餘額不足"
      note="請先加值"
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency="TWD" tilt={false} />
    </TransitGate>
  );
}`,"top-up":`import { useState } from "react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { TransitCard, TransitTopUp } from "./ui/transit-card";

export function TopUp() {
  const [balance, setBalance] = useState(380);
  const [sum, setSum] = useState(500);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency="TWD" />
      <TransitTopUp
        sums={[100, 200, 500, 1000]}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={10000}
        currency="TWD"
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > 10000}
          onClick={() => void run(pay)}
        >
          加值
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}`,trips:`import { TransitTrips } from "./ui/transit-card";

export function Trips() {
  return (
    <TransitTrips
      currency="TWD"
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: "忠孝復興",
          to: "忠孝敦化",
          at: Date.UTC(2026, 11, 18, 3),
          amount: -20,
        },
        {
          id: "3",
          kind: "shop",
          from: "站內超商",
          at: Date.UTC(2026, 11, 17, 3),
          amount: -65,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: 500,
        },
        {
          id: "1",
          kind: "ride",
          from: "忠孝敦化",
          to: "國父紀念館",
          at: Date.UTC(2026, 11, 16, 3),
          amount: -20,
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
      name="濱海線"
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={380}
      currency="TWD"
      trip={{ from: "忠孝復興", to: "忠孝敦化" }}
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
        balance={380}
        currency="TWD"
        trip={{ from: "忠孝復興", to: "忠孝敦化" }}
      />
      <Button tone="primary">加值</Button>
      <Separator />
      <TransitTrips
        currency="TWD"
        entries={[
          {
            id: "2",
            kind: "ride",
            from: "忠孝復興",
            to: "忠孝敦化",
            at: Date.UTC(2026, 11, 18, 3),
            amount: -20,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: 500,
          },
        ]}
      />
    </Card>
  );
}`}};export{e as default};