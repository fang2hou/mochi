var e={texts:{received:`선물 받은 기프트카드`,receivedNote:`카드를 누르면 코드가 열립니다. CardWallet 안에 멤버십 카드와 함께 넣을 수도 있습니다.`,partly:`일부 금액 사용`,give:`기프트카드 선물하기`,looks:`디자인`,looksNote:`color로 카드 배경과 일러스트 색상을 함께 바꿉니다.`,withPin:`PIN 번호 표시`,withPinNote:`codeNote로 카드 번호 아래에 보조 문구를 덧붙입니다.`,advice:`남은 잔액 보여 주기`,adviceDo:`계산대에 가기 전부터 카드에서 잔액과 유효기간을 바로 확인할 수 있습니다.`,adviceDont:`처음 금액만 적혀 있으면 얼마가 남았는지 알 수 없습니다.`,shop:`청계문고`,giver:`서연`,message:`생일 축하해, 좋은 책 만나길`,until:`2027. 12. 31.까지`,pay:`₩18,000 결제`,startOver:`다시 시작`,giveTitle:`기프트카드 보내기`,amountLabel:`금액`,messageLabel:`메시지`,toCheckout:`결제하러 가기`,pin:`PIN 4826`,currency:`KRW`,amount:5e4,purchase:18e3,sums:[1e4,3e4,5e4,1e5]},code:{received:`import { GiftCard } from "./ui/gift-card";

export function Received() {
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name="청계문고"
      number="2907315560948217"
      amount={50000}
      currency="KRW"
      from="서연"
      message="생일 축하해, 좋은 책 만나길"
      until="2027. 12. 31.까지"
      style={{ width: 360 }}
    />
  );
}`,"partly-used":`import { useState } from "react";
import { Button } from "./ui/button";
import { GiftCard } from "./ui/gift-card";

export function PartlyUsed() {
  const [balance, setBalance] = useState(50000);
  const isPaid = balance < 50000;
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 360,
      }}
    >
      <Button
        tone="ghost"
        onClick={() => setBalance(isPaid ? 50000 : 50000 - 18000)}
      >
        {isPaid ? "다시 시작" : "₩18,000 결제"}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name="청계문고"
        number="2907315560948217"
        amount={50000}
        balance={balance}
        currency="KRW"
        until="2027. 12. 31.까지"
      />
    </div>
  );
}`,give:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Field, FieldLabel } from "./ui/field";
import {
  GiftCard,
  type GiftCardLook,
  GiftCardDesignPicker,
} from "./ui/gift-card";
import { Input } from "./ui/input";
import { formatMoney } from "./ui/money-format";
import { RadioGroup, RadioTile } from "./ui/radio-group";
import { useUiLocale } from "./ui/ui-text";

export function Give() {
  const locale = useUiLocale();
  const [amount, setAmount] = useState(50000);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState("생일 축하해, 좋은 책 만나길");
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>기프트카드 보내기</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name="청계문고"
        number="2907315560948217"
        amount={amount}
        currency="KRW"
        from="서연"
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup aria-label="금액" value={amount} onValueChange={setAmount}>
        {[10000, 30000, 50000, 100000].map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: "KRW", locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>메시지</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">결제하러 가기</Button>
    </Card>
  );
}`,looks:`import { GiftCard } from "./ui/gift-card";

export function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={50000}
        currency="KRW"
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={50000}
        currency="KRW"
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={50000}
        currency="KRW"
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={50000}
        currency="KRW"
      />
    </div>
  );
}`,"with-pin":`import { GiftCard } from "./ui/gift-card";

export function WithPin() {
  return (
    <GiftCard
      defaultOpen
      look="dots"
      color="var(--color-ai)"
      name="청계문고"
      number="2907315560948217"
      codeNote="PIN 4826"
      amount={50000}
      balance={50000 - 18000}
      currency="KRW"
      until="2027. 12. 31.까지"
      style={{ width: 360 }}
    />
  );
}`}};export{e as default};