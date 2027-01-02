import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{$l as t,Br as n,Ji as r,Kr as i,Oa as a,S as o,T as s,Ur as c,Wd as l,Yi as u,b as d,bn as f,lu as p,or as m,po as h,sr as g,w as _,x as v,xn as y,y as b}from"./index-CdAl2mnB.js";import{n as x,t as S}from"./gift-card-BYke_18y.js";import{t as C}from"./money-format-DAfI7ncx.js";var w=e(l(),1),T=p(),E={title:{ja:`ギフトカード`,zh:`礼品卡`,en:`Gift card`},group:`shopping`},D=u({ja:{received:`届いたギフトカード`,receivedNote:`カードを押すとコードが開きます。CardWalletに会員証と並べて入れることもできます。`,partly:`残高の一部を使う`,give:`ギフトカードを贈る`,looks:`デザイン`,looksNote:`colorでカードとイラストの配色を変更できます。`,withPin:`PIN番号付き`,withPinNote:`codeNoteで番号の下に補足テキストを追加できます。`,advice:`使える残高を表示する`,adviceDo:`レジに並ぶ前に残高と有効期限をカード上で確認できます。`,adviceDont:`額面だけでは、あといくら使えるのかわかりません。`,shop:`しのざき書店`,giver:`美咲`,message:`お誕生日おめでとう！素敵な一冊を`,until:`2027年12月31日まで`,pay:`¥1,800を支払う`,startOver:`最初に戻す`,giveTitle:`ギフトカードを贈る`,amountLabel:`金額`,messageLabel:`メッセージ`,toCheckout:`お支払いへ進む`,pin:`PIN 4826`,currency:`JPY`,amount:5e3,purchase:1800,sums:[1e3,3e3,5e3,1e4]},zh:{received:`收到的礼品卡`,receivedNote:`点击卡面即可展开条码，也可与会员卡一起放入 CardWallet。`,partly:`余额扣减`,give:`赠送礼品卡`,looks:`卡面样式`,looksNote:`color 会同时改变卡面底色与插画配色。`,withPin:`附带密码`,withPinNote:`通过 codeNote 可在卡号下方增加一行说明。`,advice:`标明剩余金额`,adviceDo:`结账前就能在卡面上看到当前余额和有效期。`,adviceDont:`只写初始面额，看不出卡里还剩多少。`,shop:`知新书店`,giver:`晓雯`,message:`生日快乐，挑本喜欢的书吧。`,until:`有效期至 2027-12-31`,pay:`支付 ¥68`,startOver:`重置`,giveTitle:`赠送礼品卡`,amountLabel:`面额`,messageLabel:`祝福语`,toCheckout:`去结算`,pin:`密码 4826`,currency:`CNY`,amount:200,purchase:68,sums:[50,100,200,500]},en:{received:`Received gift card`,receivedNote:`Select the card to reveal its code. It also fits in CardWallet alongside member cards.`,partly:`Using part of the balance`,give:`Send a gift card`,looks:`Card designs`,looksNote:`color tints both the card and its illustration.`,withPin:`Card with a PIN`,withPinNote:`codeNote adds a line below the card number.`,advice:`Show the remaining balance`,adviceDo:`The current balance and expiration date appear on the card before checkout.`,adviceDont:`Showing only the original amount hides how much is left.`,shop:`Euclid Books`,giver:`Maya`,message:`Happy birthday! Enjoy a good book.`,until:`Valid through 12/31/2027`,pay:`Pay $18.25`,startOver:`Start over`,giveTitle:`Send a gift card`,amountLabel:`Amount`,messageLabel:`Message`,toCheckout:`Continue to checkout`,pin:`PIN 4826`,currency:`USD`,amount:50,purchase:18.25,sums:[15,25,50,100]}},`gift-card.texts`);function O(){let e=r(D);return(0,T.jsx)(S,{look:`ribbon`,color:`var(--color-danger)`,name:e.shop,number:`2907315560948217`,amount:e.amount,currency:e.currency,from:e.giver,message:e.message,until:e.until,style:{width:360}})}function k(){let e=r(D),[n,i]=(0,w.useState)(e.amount),a=n<e.amount;return(0,T.jsxs)(`div`,{style:{display:`grid`,justifyItems:`center`,gap:`var(--space-8)`,width:360},children:[(0,T.jsx)(t,{tone:`ghost`,onClick:()=>i(a?e.amount:e.amount-e.purchase),children:a?e.startOver:e.pay}),(0,T.jsx)(S,{look:`mochi`,color:`var(--color-accent-fill)`,name:e.shop,number:`2907315560948217`,amount:e.amount,balance:n,currency:e.currency,until:e.until})]})}function A(){let e=r(D),o=h(),[s,l]=(0,w.useState)(e.amount),[u,d]=(0,w.useState)(`mochi`),[p,_]=(0,w.useState)(e.message);return(0,T.jsxs)(n,{style:{width:400},children:[(0,T.jsx)(c,{children:(0,T.jsx)(i,{children:e.giveTitle})}),(0,T.jsx)(S,{look:u,color:`var(--color-success)`,name:e.shop,number:`2907315560948217`,amount:s,currency:e.currency,from:e.giver,message:p}),(0,T.jsx)(x,{value:u,onValueChange:d,color:`var(--color-success)`}),(0,T.jsx)(m,{"aria-label":e.amountLabel,value:s,onValueChange:l,children:e.sums.map(t=>(0,T.jsx)(g,{value:t,children:C(t,{currency:e.currency,locale:o,short:!0})},t))}),(0,T.jsxs)(f,{children:[(0,T.jsx)(y,{children:e.messageLabel}),(0,T.jsx)(a,{size:`large`,maxLength:40,value:p,onChange:e=>_(e.currentTarget.value)})]}),(0,T.jsx)(t,{tone:`primary`,children:e.toCheckout})]})}function j(){let e=r(D);return(0,T.jsxs)(o,{by:`look`,wide:!0,children:[(0,T.jsx)(S,{look:`plain`,number:`2907315560948217`,amount:e.amount,currency:e.currency}),(0,T.jsx)(S,{look:`mochi`,number:`2907315560948217`,amount:e.amount,currency:e.currency}),(0,T.jsx)(S,{look:`ribbon`,number:`2907315560948217`,amount:e.amount,currency:e.currency}),(0,T.jsx)(S,{look:`dots`,number:`2907315560948217`,amount:e.amount,currency:e.currency})]})}function M(){let e=r(D);return(0,T.jsx)(S,{defaultOpen:!0,look:`dots`,color:`var(--color-ai)`,name:e.shop,number:`2907315560948217`,codeNote:e.pin,amount:e.amount,balance:e.amount-e.purchase,currency:e.currency,until:e.until,style:{width:360}})}function N(){let e=r(D);return(0,T.jsxs)(v,{showsMarks:!0,children:[(0,T.jsx)(d,{id:`received`,code:{ja:`import { GiftCard } from "./ui/gift-card";

export function Received() {
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name="しのざき書店"
      number="2907315560948217"
      amount={5000}
      currency="JPY"
      from="美咲"
      message="お誕生日おめでとう！素敵な一冊を"
      until="2027年12月31日まで"
      style={{ width: 360 }}
    />
  );
}`,zh:`import { GiftCard } from "./ui/gift-card";

export function Received() {
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name="知新书店"
      number="2907315560948217"
      amount={200}
      currency="CNY"
      from="晓雯"
      message="生日快乐，挑本喜欢的书吧。"
      until="有效期至 2027-12-31"
      style={{ width: 360 }}
    />
  );
}`,en:`import { GiftCard } from "./ui/gift-card";

export function Received() {
  return (
    <GiftCard
      look="ribbon"
      color="var(--color-danger)"
      name="Euclid Books"
      number="2907315560948217"
      amount={50}
      currency="USD"
      from="Maya"
      message="Happy birthday! Enjoy a good book."
      until="Valid through 12/31/2027"
      style={{ width: 360 }}
    />
  );
}`,key:`gift-card.code.received`},needs:{parts:[],packages:[]},title:e.received,note:e.receivedNote,of:O}),(0,T.jsx)(d,{id:`partly-used`,code:{ja:`import { useState } from "react";
import { Button } from "./ui/button";
import { GiftCard } from "./ui/gift-card";

export function PartlyUsed() {
  const [balance, setBalance] = useState(5000);
  const isPaid = balance < 5000;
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
        onClick={() => setBalance(isPaid ? 5000 : 5000 - 1800)}
      >
        {isPaid ? "最初に戻す" : "¥1,800を支払う"}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name="しのざき書店"
        number="2907315560948217"
        amount={5000}
        balance={balance}
        currency="JPY"
        until="2027年12月31日まで"
      />
    </div>
  );
}`,zh:`import { useState } from "react";
import { Button } from "./ui/button";
import { GiftCard } from "./ui/gift-card";

export function PartlyUsed() {
  const [balance, setBalance] = useState(200);
  const isPaid = balance < 200;
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 360,
      }}
    >
      <Button tone="ghost" onClick={() => setBalance(isPaid ? 200 : 200 - 68)}>
        {isPaid ? "重置" : "支付 ¥68"}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name="知新书店"
        number="2907315560948217"
        amount={200}
        balance={balance}
        currency="CNY"
        until="有效期至 2027-12-31"
      />
    </div>
  );
}`,en:`import { useState } from "react";
import { Button } from "./ui/button";
import { GiftCard } from "./ui/gift-card";

export function PartlyUsed() {
  const [balance, setBalance] = useState(50);
  const isPaid = balance < 50;
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: 360,
      }}
    >
      <Button tone="ghost" onClick={() => setBalance(isPaid ? 50 : 50 - 18.25)}>
        {isPaid ? "Start over" : "Pay $18.25"}
      </Button>
      <GiftCard
        look="mochi"
        color="var(--color-accent-fill)"
        name="Euclid Books"
        number="2907315560948217"
        amount={50}
        balance={balance}
        currency="USD"
        until="Valid through 12/31/2027"
      />
    </div>
  );
}`,key:`gift-card.code.partly-used`},needs:{parts:[],packages:[]},title:e.partly,of:k}),(0,T.jsx)(d,{id:`give`,code:{ja:`import { useState } from "react";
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
  const [amount, setAmount] = useState(5000);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState("お誕生日おめでとう！素敵な一冊を");
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>ギフトカードを贈る</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name="しのざき書店"
        number="2907315560948217"
        amount={amount}
        currency="JPY"
        from="美咲"
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup aria-label="金額" value={amount} onValueChange={setAmount}>
        {[1000, 3000, 5000, 10000].map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: "JPY", locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>メッセージ</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">お支払いへ進む</Button>
    </Card>
  );
}`,zh:`import { useState } from "react";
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
  const [amount, setAmount] = useState(200);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState("生日快乐，挑本喜欢的书吧。");
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>赠送礼品卡</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name="知新书店"
        number="2907315560948217"
        amount={amount}
        currency="CNY"
        from="晓雯"
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup aria-label="面额" value={amount} onValueChange={setAmount}>
        {[50, 100, 200, 500].map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: "CNY", locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>祝福语</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">去结算</Button>
    </Card>
  );
}`,en:`import { useState } from "react";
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
  const [amount, setAmount] = useState(50);
  const [look, setLook] = useState<GiftCardLook>("mochi");
  const [message, setMessage] = useState("Happy birthday! Enjoy a good book.");
  return (
    <Card style={{ width: 400 }}>
      <CardHeader>
        <CardTitle>Send a gift card</CardTitle>
      </CardHeader>
      <GiftCard
        look={look}
        color="var(--color-success)"
        name="Euclid Books"
        number="2907315560948217"
        amount={amount}
        currency="USD"
        from="Maya"
        message={message}
      />
      <GiftCardDesignPicker
        value={look}
        onValueChange={setLook}
        color="var(--color-success)"
      />
      <RadioGroup aria-label="Amount" value={amount} onValueChange={setAmount}>
        {[15, 25, 50, 100].map((sum) => (
          <RadioTile key={sum} value={sum}>
            {formatMoney(sum, { currency: "USD", locale, short: true })}
          </RadioTile>
        ))}
      </RadioGroup>
      <Field>
        <FieldLabel>Message</FieldLabel>
        <Input
          size="large"
          maxLength={40}
          value={message}
          onChange={(event) => setMessage(event.currentTarget.value)}
        />
      </Field>
      <Button tone="primary">Continue to checkout</Button>
    </Card>
  );
}`,key:`gift-card.code.give`},needs:{parts:[`card`,`field`,`input`],packages:[]},title:e.give,ground:`desk`,of:A}),(0,T.jsx)(d,{id:`looks`,code:{ja:`import { GiftCard } from "./ui/gift-card";

export function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={5000}
        currency="JPY"
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={5000}
        currency="JPY"
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={5000}
        currency="JPY"
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={5000}
        currency="JPY"
      />
    </div>
  );
}`,zh:`import { GiftCard } from "./ui/gift-card";

export function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={200}
        currency="CNY"
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={200}
        currency="CNY"
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={200}
        currency="CNY"
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={200}
        currency="CNY"
      />
    </div>
  );
}`,en:`import { GiftCard } from "./ui/gift-card";

export function Looks() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <GiftCard
        look="plain"
        number="2907315560948217"
        amount={50}
        currency="USD"
      />
      <GiftCard
        look="mochi"
        number="2907315560948217"
        amount={50}
        currency="USD"
      />
      <GiftCard
        look="ribbon"
        number="2907315560948217"
        amount={50}
        currency="USD"
      />
      <GiftCard
        look="dots"
        number="2907315560948217"
        amount={50}
        currency="USD"
      />
    </div>
  );
}`,key:`gift-card.code.looks`},needs:{parts:[],packages:[]},title:e.looks,note:e.looksNote,of:j}),(0,T.jsx)(d,{id:`with-pin`,code:{ja:`import { GiftCard } from "./ui/gift-card";

export function WithPin() {
  return (
    <GiftCard
      defaultOpen
      look="dots"
      color="var(--color-ai)"
      name="しのざき書店"
      number="2907315560948217"
      codeNote="PIN 4826"
      amount={5000}
      balance={5000 - 1800}
      currency="JPY"
      until="2027年12月31日まで"
      style={{ width: 360 }}
    />
  );
}`,zh:`import { GiftCard } from "./ui/gift-card";

export function WithPin() {
  return (
    <GiftCard
      defaultOpen
      look="dots"
      color="var(--color-ai)"
      name="知新书店"
      number="2907315560948217"
      codeNote="密码 4826"
      amount={200}
      balance={200 - 68}
      currency="CNY"
      until="有效期至 2027-12-31"
      style={{ width: 360 }}
    />
  );
}`,en:`import { GiftCard } from "./ui/gift-card";

export function WithPin() {
  return (
    <GiftCard
      defaultOpen
      look="dots"
      color="var(--color-ai)"
      name="Euclid Books"
      number="2907315560948217"
      codeNote="PIN 4826"
      amount={50}
      balance={50 - 18.25}
      currency="USD"
      until="Valid through 12/31/2027"
      style={{ width: 360 }}
    />
  );
}`,key:`gift-card.code.with-pin`},needs:{parts:[],packages:[]},title:e.withPin,note:e.withPinNote,of:M}),(0,T.jsxs)(b,{title:e.advice,children:[(0,T.jsx)(_,{note:e.adviceDo,children:(0,T.jsx)(S,{name:e.shop,number:`2907315560948217`,amount:e.amount,balance:e.amount-e.purchase,currency:e.currency,until:e.until,style:{width:300}})}),(0,T.jsx)(s,{note:e.adviceDont,children:(0,T.jsx)(S,{name:e.shop,number:`2907315560948217`,amount:e.amount,currency:e.currency,style:{width:300}})})]})]})}export{N as default,E as meta,D as texts};