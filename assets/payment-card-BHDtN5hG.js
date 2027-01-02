var e={texts:{form:`卡片表單`,formNote:`PaymentCardForm 會即時反映輸入內容，僅供原型設計使用；正式環境請改用金流商提供的託管輸入欄位。`,hosted:`搭配託管欄位`,hostedNote:`託管欄位不會公開完整卡號，請將金流商回傳的發卡組織與目前聚焦欄位傳入 network 與 focus。`,networks:`發卡組織`,networksNote:`依卡號自動判斷發卡組織，並對應套用標誌、卡面色調、卡號分組與安全碼長度。`,code:`安全碼`,codeNote:`傳入 focus="code" 時卡片會翻至背面；美國運通卡的安全碼則位於正面。`,saved:`已儲存的卡片`,savedNote:`傳入 last4 即可只顯示卡號末四碼。`,selected:`已選取`,expired:`已過期`,sizes:`尺寸`,list:`用於清單`,listNote:`size="mini" 適合放入清單列中。`,custom:`自訂顏色與標誌`,customNote:`color 設定卡面底色，marks 可傳入自訂圖樣以取代內建標誌。`,errors:`錯誤狀態`,numberError:`請確認卡號是否正確`,expiryError:`此卡片已過期`,holder:`CHEN YA-TING`,work:`公司卡`,private:`個人卡`,expires:`08/29 到期`,ended:`03/26 已過期`,expiredBadge:`已過期`,pay:`付款 NT$1,280`,advice:`只顯示必要資訊`,adviceDo:`已儲存的卡片只顯示末四碼。`,adviceDont:`不要再次顯示完整卡號。`,accepted:`支援的發卡組織`,acceptedNote:`辨識出卡號前會並排顯示 accepted 指定的發卡組織標誌；傳入空陣列則不顯示。`},code:{"card-form":`import { useState } from "react";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";

export function CardForm() {
  const [card, setCard] = useState(emptyCard);
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <Form onFormSubmit={pay} style={{ width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FormActions>
        <FormSubmit>付款 NT$1,280</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"hosted-fields":`import { PaymentCard } from "./ui/payment-card";

export function HostedFields() {
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name="CHEN YA-TING"
      focus="expiry"
      style={{ width: 340 }}
    />
  );
}`,networks:`import { PaymentCard } from "./ui/payment-card";

export function Networks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-12)",
      }}
    >
      <PaymentCard
        number="4242424242424242"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 272 }}
      />
    </div>
  );
}`,"accepted-networks":`import { PaymentCard } from "./ui/payment-card";

export function AcceptedNetworks() {
  return (
    <PaymentCard
      number="••••"
      accepted={["visa", "mastercard", "amex", "diners", "discover"]}
      style={{ width: 340 }}
    />
  );
}`,"security-code":`import { PaymentCard } from "./ui/payment-card";

export function SecurityCode() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        network="visa"
        number="4242424242424242"
        name="CHEN YA-TING"
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name="CHEN YA-TING"
        expiry="0829"
        code="1234"
        focus="code"
        style={{ width: 272 }}
      />
    </div>
  );
}`,saved:`import { PaymentCard } from "./ui/payment-card";

export function Saved() {
  return (
    <PaymentCard
      network="jcb"
      last4="0505"
      name="CHEN YA-TING"
      expiry="0829"
      style={{ width: 300 }}
    />
  );
}`,selected:`import { PaymentCard } from "./ui/payment-card";

export function Selected() {
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="CHEN YA-TING"
      expiry="0829"
      selected
      style={{ width: 300 }}
    />
  );
}`,"expired-card":`import { PaymentCard } from "./ui/payment-card";

export function ExpiredCard() {
  return (
    <PaymentCard
      network="mastercard"
      last4="4444"
      name="CHEN YA-TING"
      expiry="0326"
      expired
      style={{ width: 300 }}
    />
  );
}`,sizes:`import { PaymentCard } from "./ui/payment-card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        size="regular"
        network="visa"
        last4="4242"
        name="CHEN YA-TING"
        expiry="0829"
        style={{ width: 300 }}
      />
      <PaymentCard size="mini" network="visa" last4="4242" />
    </div>
  );
}`,"in-list":`import { Badge } from "./ui/badge";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { PaymentCard } from "./ui/payment-card";

export function InList() {
  return (
    <List style={{ width: 380 }}>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="visa" last4="4242" selected />
          <ListText title="公司卡" description="08/29 到期" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title="個人卡" description="03/26 已過期" />
          <Badge tone="danger">已過期</Badge>
        </ListRow>
      </ListItem>
    </List>
  );
}`,"custom-look":`import { PaymentCard } from "./ui/payment-card";

export function CustomLook() {
  const mark = (
    <svg viewBox="0 0 40 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0 0 20c6 0 8-4 8-10S18 2 12 2Z" />
      <path d="M28 2c-6 0-8 4-8 10s2 10 8 10a10 10 0 0 0 0-20Z" opacity="0.5" />
    </svg>
  );
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="CHEN YA-TING"
      expiry="0829"
      color="var(--color-accent-fill)"
      marks={{ visa: mark }}
      style={{ width: 300 }}
    />
  );
}`,"with-errors":`import { useState } from "react";
import { PaymentCardForm } from "./ui/payment-card-fields";

export function WithErrors() {
  const [card, setCard] = useState({
    number: "4242424242424243",
    name: "CHEN YA-TING",
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{ number: "請確認卡號是否正確", expiry: "此卡片已過期" }}
      style={{ width: 720 }}
    />
  );
}`}};export{e as default};