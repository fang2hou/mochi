var e={texts:{form:`카드 입력 폼`,formNote:`PaymentCardForm은 입력한 내용을 카드에 실시간으로 비춰 줍니다. 프로토타입 전용이므로 실제 서비스에서는 결제 대행사의 호스티드 필드를 쓰세요.`,hosted:`호스티드 필드 연동`,hostedNote:`호스티드 필드는 카드 번호를 외부에 노출하지 않습니다. 필드가 알려 주는 브랜드와 포커스 위치만 network와 focus로 넘기세요.`,networks:`카드 브랜드`,networksNote:`카드 번호로 브랜드를 판별해 로고, 카드 색상, 숫자 간격, 보안 코드 자릿수를 맞춥니다.`,code:`보안 코드`,codeNote:`focus="code"가 되면 카드가 뒤집힙니다. Amex는 보안 코드가 앞면에 표시됩니다.`,saved:`저장된 카드`,savedNote:`last4만 넘기면 끝 네 자리만 표시합니다.`,selected:`선택됨`,expired:`만료됨`,sizes:`크기`,list:`목록에 넣기`,listNote:`size="mini"는 목록 한 줄에 들어가는 작은 크기입니다.`,custom:`색상과 로고 지정`,customNote:`color로 카드 바탕색을 정하고, marks에는 기본 로고 대신 쓸 이미지를 넘깁니다.`,errors:`오류 표시`,numberError:`카드 번호를 확인해 주세요`,expiryError:`유효기간이 지난 카드입니다`,holder:`KIM SEOYEON`,work:`법인 카드`,private:`개인 카드`,expires:`유효기간 08/29`,ended:`03/26 만료`,expiredBadge:`만료됨`,pay:`38,000원 결제`,advice:`필요한 정보만 보여 주기`,adviceDo:`저장된 카드는 끝 네 자리만 표시합니다.`,adviceDont:`저장된 카드의 전체 번호를 다시 노출하지 마세요.`,accepted:`지원 브랜드`,acceptedNote:`카드 번호로 브랜드가 판별되기 전까지 accepted에 넘긴 브랜드 로고를 나란히 보여 주며, 빈 배열을 넘기면 숨깁니다.`},code:{"card-form":`import { useState } from "react";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";

export function CardForm() {
  const [card, setCard] = useState(emptyCard);
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <Form onFormSubmit={pay} style={{ width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FormActions>
        <FormSubmit>38,000원 결제</FormSubmit>
      </FormActions>
    </Form>
  );
}`,"hosted-fields":`import { PaymentCard } from "./ui/payment-card";

export function HostedFields() {
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name="KIM SEOYEON"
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
        name="KIM SEOYEON"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name="KIM SEOYEON"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name="KIM SEOYEON"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name="KIM SEOYEON"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name="KIM SEOYEON"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name="KIM SEOYEON"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name="KIM SEOYEON"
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
        name="KIM SEOYEON"
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name="KIM SEOYEON"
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
      name="KIM SEOYEON"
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
      name="KIM SEOYEON"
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
      name="KIM SEOYEON"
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
        name="KIM SEOYEON"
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
          <ListText title="법인 카드" description="유효기간 08/29" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title="개인 카드" description="03/26 만료" />
          <Badge tone="danger">만료됨</Badge>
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
      name="KIM SEOYEON"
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
    name: "KIM SEOYEON",
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{
        number: "카드 번호를 확인해 주세요",
        expiry: "유효기간이 지난 카드입니다",
      }}
      style={{ width: 720 }}
    />
  );
}`}};export{e as default};