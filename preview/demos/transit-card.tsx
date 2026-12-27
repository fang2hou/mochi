import { Anchor } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { Separator } from "../../registry/ui/separator";
import {
  TransitCard,
  TransitTopUp,
  TransitTrips,
} from "../../registry/ui/transit-card";
import { TransitGate } from "../../registry/ui/transit-gate";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "交通系ICカード", zh: "交通卡", en: "Travel card" },
  group: "display",
  order: 13,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    trip: "乗車区間",
    tripNote: "乗車中はtoを省略します。",
    gate: "改札の通過",
    gateNote: "リーダーから受け取った状態をstateに渡します。",
    touch: "タッチ",
    enter: "入場",
    exit: "出場",
    ready: "タッチしてください",
    welcome: "お進みください",
    reading: "そのままお待ちください",
    goodbye: "ありがとうございました",
    low: "残高不足",
    lowNote: "チャージしてください",
    topUp: "チャージ",
    topUpNote: "残高がmostを超える金額は選択できません。",
    topUpButton: "チャージする",
    trips: "利用履歴",
    custom: "名前、色、マークの変更",
    customNote:
      "カードの背景色と文字色は読みやすさを保つようcolorから算出されます。",
    customName: "みなとライン",
    wallet: "アプリ内表示",
    currency: "JPY",
    balance: 5420,
    fare: 178,
    sums: [1000, 3000, 5000, 10000],
    most: 20000,
    from: "表参道",
    to: "渋谷",
    third: "外苑前",
    shop: "駅ナカの売店",
    shopPaid: 380,
    secondFare: 178,
    toppedUp: 3000,
  },
  zh: {
    basic: "基础用法",
    trip: "当前行程",
    tripNote: "行程尚未结束时省略 to 即可。",
    gate: "闸机读卡",
    gateNote: "根据闸机读卡器返回的状态设置 state。",
    touch: "刷卡",
    enter: "进站",
    exit: "出站",
    ready: "请刷卡",
    welcome: "请通行",
    reading: "请勿移开卡片",
    goodbye: "一路平安",
    low: "余额不足",
    lowNote: "请先充值",
    topUp: "充值",
    topUpNote: "充值后超出 most 上限的金额档位无法选择。",
    topUpButton: "充值",
    trips: "最近行程",
    custom: "自定义名称、颜色与标识",
    customNote: "卡面底色与文字颜色由 color 自动推算，保证清晰可读。",
    customName: "海湾线",
    wallet: "应用内卡包",
    currency: "CNY",
    balance: 46.5,
    fare: 3,
    sums: [20, 50, 100, 200],
    most: 300,
    from: "东单",
    to: "王府井",
    third: "天安门东",
    shop: "站内便利店",
    shopPaid: 12.5,
    secondFare: 3,
    toppedUp: 50,
  },
  en: {
    basic: "Basic",
    trip: "Current trip",
    tripNote: "Omit to while the trip is still in progress.",
    gate: "At the gate",
    gateNote: "Set state from what your card reader reports.",
    touch: "Touch",
    enter: "Touch in",
    exit: "Touch out",
    ready: "Touch your card",
    welcome: "Welcome",
    reading: "Keep it there",
    goodbye: "Thank you",
    low: "Not enough balance",
    lowNote: "Please top up",
    topUp: "Top up",
    topUpNote:
      "Amounts that would push the balance past most can’t be selected.",
    topUpButton: "Top up",
    trips: "Recent trips",
    custom: "Custom name, color, and mark",
    customNote:
      "The card’s background and text colors are derived from color so they stay readable.",
    customName: "Harbour Line",
    wallet: "In an app",
    currency: "GBP",
    balance: 18.4,
    fare: 2.8,
    sums: [10, 20, 30, 50],
    most: 90,
    from: "Oxford Circus",
    to: "Green Park",
    third: "Victoria",
    shop: "Station newsagent",
    shopPaid: 3.6,
    secondFare: 2.8,
    toppedUp: 20,
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <TransitCard
      balance={t.balance}
      currency={t.currency}
      style={{ width: 340 }}
    />
  );
}

function Trip() {
  const t = useTexts(texts);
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
        {arrived ? t.enter : t.exit}
      </Button>
      <TransitCard
        balance={t.balance - t.fare * Math.ceil(touches / 2)}
        currency={t.currency}
        trip={arrived ? { from: t.from, to: t.to } : { from: t.from }}
        style={{ width: 340 }}
      />
    </div>
  );
}

function Gate() {
  const t = useTexts(texts);
  const [state, setState] = useState<"closed" | "touching" | "open">("closed");
  const [touches, setTouches] = useState(0);
  const inside = touches % 2 === 1;
  const saying = {
    closed: t.ready,
    touching: t.reading,
    open: inside ? t.welcome : t.goodbye,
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
        {t.touch}
      </Button>
      <TransitGate state={state} text={saying[state]} style={{ width: 340 }}>
        <TransitCard
          balance={t.balance - t.fare * Math.floor(touches / 2)}
          currency={t.currency}
          {...(touches > 0 && {
            trip: inside ? { from: t.from } : { from: t.from, to: t.to },
          })}
          tilt={false}
        />
      </TransitGate>
    </div>
  );
}

function Refused() {
  const t = useTexts(texts);
  return (
    <TransitGate
      state="refused"
      text={t.low}
      note={t.lowNote}
      style={{ width: 340 }}
    >
      <TransitCard balance={0} currency={t.currency} tilt={false} />
    </TransitGate>
  );
}

function TopUp() {
  const t = useTexts(texts);
  const [balance, setBalance] = useState(t.balance);
  const [sum, setSum] = useState(t.toppedUp);
  const { state, run } = useFeedback();
  const pay = async () => {
    await new Promise<void>((done) => setTimeout(done, 900));
    setBalance(balance + sum);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-10)", width: 340 }}>
      <TransitCard balance={balance} currency={t.currency} />
      <TransitTopUp
        sums={t.sums}
        value={sum}
        onValueChange={setSum}
        balance={balance}
        most={t.most}
        currency={t.currency}
      >
        <FeedbackButton
          tone="primary"
          feedback={state}
          disabled={balance + sum > t.most}
          onClick={() => void run(pay)}
        >
          {t.topUpButton}
        </FeedbackButton>
      </TransitTopUp>
    </div>
  );
}

function Trips() {
  const t = useTexts(texts);
  return (
    <TransitTrips
      currency={t.currency}
      style={{ width: 380 }}
      entries={[
        {
          id: "4",
          kind: "ride",
          from: t.from,
          to: t.to,
          at: Date.UTC(2026, 11, 18, 3),
          amount: -t.fare,
        },
        {
          id: "3",
          kind: "shop",
          from: t.shop,
          at: Date.UTC(2026, 11, 17, 3),
          amount: -t.shopPaid,
        },
        {
          id: "2",
          kind: "top-up",
          at: Date.UTC(2026, 11, 17, 3),
          amount: t.toppedUp,
        },
        {
          id: "1",
          kind: "ride",
          from: t.to,
          to: t.third,
          at: Date.UTC(2026, 11, 16, 3),
          amount: -t.secondFare,
        },
      ]}
    />
  );
}

function CustomLook() {
  const t = useTexts(texts);
  return (
    <TransitCard
      name={t.customName}
      mark={<Icon icon={Anchor} size={20} />}
      color="var(--color-ai)"
      balance={t.balance}
      currency={t.currency}
      trip={{ from: t.from, to: t.to }}
      style={{ width: 340 }}
    />
  );
}

function InApp() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 380 }}>
      <TransitCard
        balance={t.balance}
        currency={t.currency}
        trip={{ from: t.from, to: t.to }}
      />
      <Button tone="primary">{t.topUpButton}</Button>
      <Separator />
      <TransitTrips
        currency={t.currency}
        entries={[
          {
            id: "2",
            kind: "ride",
            from: t.from,
            to: t.to,
            at: Date.UTC(2026, 11, 18, 3),
            amount: -t.fare,
          },
          {
            id: "1",
            kind: "top-up",
            at: Date.UTC(2026, 11, 17, 3),
            amount: t.toppedUp,
          },
        ]}
      />
    </Card>
  );
}

export default function TransitCardDemo() {
  const t = useTexts(texts);
  return (
    <Examples showsMarks>
      <Example title={t.basic} of={Basic} />
      <Example title={t.trip} note={t.tripNote} of={Trip} />
      <Example title={t.gate} note={t.gateNote} of={Gate} />
      <Example title={t.low} of={Refused} />
      <Example title={t.topUp} note={t.topUpNote} of={TopUp} />
      <Example title={t.trips} of={Trips} />
      <Example title={t.custom} note={t.customNote} of={CustomLook} />
      <Example title={t.wallet} ground="desk" of={InApp} />
    </Examples>
  );
}
