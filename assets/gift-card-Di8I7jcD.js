var e={texts:{received:`收到的禮物卡`,receivedNote:`點一下禮物卡會展開條碼，也能和會員卡一起收進 CardWallet。`,partly:`部分扣款`,give:`贈送禮物卡`,looks:`卡面款式`,looksNote:`color 會同時改變卡面底色與插圖配色。`,withPin:`附帶 PIN 碼`,withPinNote:`codeNote 可在卡號下方加一行補充資訊。`,advice:`標示剩餘餘額`,adviceDo:`結帳前就能在卡面上看清餘額與有效期限。`,adviceDont:`只寫原始面額，看不出裡面還剩多少錢。`,shop:`新南書局`,giver:`品妤`,message:`生日快樂，挑本喜歡的書慢慢讀。`,until:`效期至 2027 年 12 月 31 日`,pay:`付款 $380`,startOver:`重新開始`,giveTitle:`寄送禮物卡`,amountLabel:`面額`,messageLabel:`留言`,toCheckout:`前往結帳`,pin:`PIN 碼 4826`,currency:`TWD`,amount:1e3,purchase:380,sums:[300,500,1e3,2e3]},code:{received:`import { GiftCard } from "./ui/gift-card";

export function Received() {
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name="新南書局"
      number="2907315560948217"
      amount={1000}
      currency="TWD"
      from="品妤"
      message="生日快樂，挑本喜歡的書慢慢讀。"
      until="效期至 2027 年 12 月 31 日"
      style={{ width: 360 }}
    />
  );
}`,"partly-used":`import { useState } from "react";
import { Button } from "./ui/button";
import { GiftCard } from "./ui/gift-card";

export function PartlyUsed() {
  const [balance, setBalance] = useState(1000);
  const isPaid = balance < 1000;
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
        onClick={() => setBalance(isPaid ? 1000 : 1000 - 380)}
      >
        {isPaid ? "重新開始" : "付款 $380"}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name="新南書局"
        number="2907315560948217"
        amount={1000}
        balance={balance}
        currency="TWD"
        until="效期至 2027 年 12 月 31 日"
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
  const [amount, setAmount] = useState(1000);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState("生日快樂，挑本喜歡的書慢慢讀。");
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>寄送禮物卡</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name="新南書局"
        number="2907315560948217"
        amount={amount}
        currency="TWD"
        from="品妤"
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup aria-label="面額" value={amount} onValueChange={setAmount}>
        {[300, 500, 1000, 2000].map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: "TWD", locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>留言</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">前往結帳</Button>
    </Card>
  );
}`,looks:`import { GiftCard } from "./ui/gift-card";

export function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={1000}
        currency="TWD"
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={1000}
        currency="TWD"
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={1000}
        currency="TWD"
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={1000}
        currency="TWD"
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
      name="新南書局"
      number="2907315560948217"
      codeNote="PIN 碼 4826"
      amount={1000}
      balance={1000 - 380}
      currency="TWD"
      until="效期至 2027 年 12 月 31 日"
      style={{ width: 360 }}
    />
  );
}`}};export{e as default};