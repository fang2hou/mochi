import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Field, FieldLabel } from "../../registry/ui/field";
import {
  GiftCard,
  type GiftCardLook,
  GiftCardDesignPicker,
} from "../../registry/ui/gift-card";
import { Input } from "../../registry/ui/input";
import { formatMoney } from "../../registry/ui/money-format";
import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { useUiLocale } from "../../registry/ui/ui-text";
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
  title: { ja: "ギフトカード", zh: "礼品卡", en: "Gift card" },
  group: "shopping",
};

export const texts = defineTexts({
  ja: {
    received: "届いたギフトカード",
    receivedNote:
      "カードを押すとコードが開きます。CardWalletに会員証と並べて入れることもできます。",
    partly: "残高の一部を使う",
    give: "ギフトカードを贈る",
    looks: "デザイン",
    looksNote: "colorでカードとイラストの配色を変更できます。",
    withPin: "PIN番号付き",
    withPinNote: "codeNoteで番号の下に補足テキストを追加できます。",
    advice: "使える残高を表示する",
    adviceDo: "レジに並ぶ前に残高と有効期限をカード上で確認できます。",
    adviceDont: "額面だけでは、あといくら使えるのかわかりません。",
    shop: "しのざき書店",
    giver: "美咲",
    message: "お誕生日おめでとう！素敵な一冊を",
    until: "2027年12月31日まで",
    pay: "¥1,800を支払う",
    startOver: "最初に戻す",
    giveTitle: "ギフトカードを贈る",
    amountLabel: "金額",
    messageLabel: "メッセージ",
    toCheckout: "お支払いへ進む",
    pin: "PIN 4826",
    currency: "JPY",
    amount: 5000,
    purchase: 1800,
    sums: [1000, 3000, 5000, 10000],
  },
  zh: {
    received: "收到的礼品卡",
    receivedNote: "点击卡面即可展开条码，也可与会员卡一起放入 CardWallet。",
    partly: "余额扣减",
    give: "赠送礼品卡",
    looks: "卡面样式",
    looksNote: "color 会同时改变卡面底色与插画配色。",
    withPin: "附带密码",
    withPinNote: "通过 codeNote 可在卡号下方增加一行说明。",
    advice: "标明剩余金额",
    adviceDo: "结账前就能在卡面上看到当前余额和有效期。",
    adviceDont: "只写初始面额，看不出卡里还剩多少。",
    shop: "知新书店",
    giver: "晓雯",
    message: "生日快乐，挑本喜欢的书吧。",
    until: "有效期至 2027-12-31",
    pay: "支付 ¥68",
    startOver: "重置",
    giveTitle: "赠送礼品卡",
    amountLabel: "面额",
    messageLabel: "祝福语",
    toCheckout: "去结算",
    pin: "密码 4826",
    currency: "CNY",
    amount: 200,
    purchase: 68,
    sums: [50, 100, 200, 500],
  },
  en: {
    received: "Received gift card",
    receivedNote:
      "Select the card to reveal its code. It also fits in CardWallet alongside member cards.",
    partly: "Using part of the balance",
    give: "Send a gift card",
    looks: "Card designs",
    looksNote: "color tints both the card and its illustration.",
    withPin: "Card with a PIN",
    withPinNote: "codeNote adds a line below the card number.",
    advice: "Show the remaining balance",
    adviceDo:
      "The current balance and expiration date appear on the card before checkout.",
    adviceDont: "Showing only the original amount hides how much is left.",
    shop: "Euclid Books",
    giver: "Maya",
    message: "Happy birthday! Enjoy a good book.",
    until: "Valid through 12/31/2027",
    pay: "Pay $18.25",
    startOver: "Start over",
    giveTitle: "Send a gift card",
    amountLabel: "Amount",
    messageLabel: "Message",
    toCheckout: "Continue to checkout",
    pin: "PIN 4826",
    currency: "USD",
    amount: 50,
    purchase: 18.25,
    sums: [15, 25, 50, 100],
  },
});

function Received() {
  const t = useTexts(texts);
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name={t.shop}
      number="2907315560948217"
      amount={t.amount}
      currency={t.currency}
      from={t.giver}
      message={t.message}
      until={t.until}
      style={{ width: 360 }}
    />
  );
}

function PartlyUsed() {
  const t = useTexts(texts);
  const [balance, setBalance] = useState(t.amount);
  const isPaid = balance < t.amount;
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
        onClick={() => setBalance(isPaid ? t.amount : t.amount - t.purchase)}
      >
        {isPaid ? t.startOver : t.pay}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name={t.shop}
        number="2907315560948217"
        amount={t.amount}
        balance={balance}
        currency={t.currency}
        until={t.until}
      />
    </div>
  );
}

function Give() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const [amount, setAmount] = useState(t.amount);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState(t.message);
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>{t.giveTitle}</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name={t.shop}
        number="2907315560948217"
        amount={amount}
        currency={t.currency}
        from={t.giver}
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup
        aria-label={t.amountLabel}
        value={amount}
        onValueChange={setAmount}
      >
        {t.sums.map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: t.currency, locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>{t.messageLabel}</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">{t.toCheckout}</Button>
    </Card>
  );
}

function Looks() {
  const t = useTexts(texts);
  return (
    <Variants by="look" wide>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={t.amount}
        currency={t.currency}
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={t.amount}
        currency={t.currency}
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={t.amount}
        currency={t.currency}
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={t.amount}
        currency={t.currency}
      />
    </Variants>
  );
}

function WithPin() {
  const t = useTexts(texts);
  return (
    <GiftCard
      defaultOpen
      look="dots"
      color="var(--color-ai)"
      name={t.shop}
      number="2907315560948217"
      codeNote={t.pin}
      amount={t.amount}
      balance={t.amount - t.purchase}
      currency={t.currency}
      until={t.until}
      style={{ width: 360 }}
    />
  );
}

export default function GiftCardDemo() {
  const t = useTexts(texts);
  return (
    <Examples showsMarks>
      <Example title={t.received} note={t.receivedNote} of={Received} />
      <Example title={t.partly} of={PartlyUsed} />
      <Example title={t.give} ground="desk" of={Give} />
      <Example title={t.looks} note={t.looksNote} of={Looks} />
      <Example title={t.withPin} note={t.withPinNote} of={WithPin} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <GiftCard
            name={t.shop}
            number="2907315560948217"
            amount={t.amount}
            balance={t.amount - t.purchase}
            currency={t.currency}
            until={t.until}
            style={{ width: 300 }}
          />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <GiftCard
            name={t.shop}
            number="2907315560948217"
            amount={t.amount}
            currency={t.currency}
            style={{ width: 300 }}
          />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
