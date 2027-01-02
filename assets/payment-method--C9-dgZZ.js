var e={texts:{checkout:`결제 화면`,checkoutNote:`선택한 수단이 그 자리에서 펼쳐지며, 현재 지역에서 자주 쓰는 수단이 먼저 나옵니다.`,basic:`기본 사용법`,marks:`카드와 글로벌 로고`,marksNote:`payment-marks에서 로고를 가져와 항목의 mark로 심볼을 전달합니다. 지정하지 않으면 일반 아이콘이 표시됩니다.`,code:`QR 코드`,codeNote:`until로 만료 시각을 정하고, 사용자가 재발급을 누르면 onRenew가 실행됩니다.`,expiredCode:`만료된 QR 코드`,orderNote:`전달한 순서를 그대로 유지하려면 byLocale={false}로 설정합니다.`,disabled:`비활성화`,total:`결제 금액`,sum:`38,000원`,pay:`38,000원 결제`,savedName:`Visa 끝자리 4242`,savedNote:`유효기간 08/29`,addCard:`새 카드 추가`,scan:`휴대폰으로 스캔`,scanNote:`앱을 열고 이 코드를 스캔해 결제하세요.`,openApp:`기기에서 결제를 승인해 주세요.`,bankNote:`주문이 접수되면 입금 계좌를 안내해 드립니다. 3일 안에 입금해 주세요.`,phone:`휴대폰 번호`,phoneSample:`010-1234-5678`,phoneNote:`편의점 계산대에서 보여 줄 결제 번호를 문자로 보내 드립니다.`,bankTime:`영업일 기준 1~2일 소요`,cashTime:`3일 이내 결제`,ownName:`키나코페이`,ownNote:`잔액 52,000원`,unavailable:`이 주문에서는 사용할 수 없습니다`,advice:`목록은 간결하게`,adviceDo:`자주 쓰는 결제 수단만 먼저 보여 주고 나머지는 접어 둡니다.`,adviceDont:`모든 결제 수단을 처음부터 한꺼번에 펼치지 마세요.`,ownMark:`자체 로고`,ownMarkNote:`mark로 기본 로고 대신 원하는 아이콘이나 이미지를 넣을 수 있습니다.`,markForms:`심볼과 전체 로고`,markTones:`브랜드 색상과 단색`,listTones:`목록의 로고 색상`,listTonesNote:`기본적으로 마우스를 올리거나 선택할 때만 브랜드 색상이 나타나며, markTone으로 컬러나 단색을 고정할 수 있습니다.`,inJapan:`일본`,inJapanNote:`남은 수단이 5개를 넘으면 “다른 결제 수단” 아래로 묶입니다.`,inChina:`중국`,inUnitedStates:`미국`,lastUsed:`최근 결제 수단 먼저 표시`,lastUsedNote:`지난번에 사용한 수단의 value를 lastUsed로 전달합니다.`,marksInJapan:`일본 결제 로고`,marksInChina:`중국 결제 로고`,marksInUnitedStates:`미국 결제 로고`,pointMarks:`일본 포인트 로고`,withoutBrand:`일반 결제 아이콘`,withoutBrandNote:`payment-icons에서 가져와 쓸 수 있습니다.`,store:`편의점 결제`,transfer:`계좌이체`,onDelivery:`현금 착불`,phoneBill:`휴대폰 결제`,giftCard:`기프트카드`,memberCard:`멤버십 카드`,redeemCode:`교환 코드`,title:`결제 수단`},code:{checkout:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Input } from "./ui/input";
import { PaymentCard } from "./ui/payment-card";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";
import { PaymentCode } from "./ui/payment-code";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { AlipayMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PayPayMark } from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

const holdsMs = 5 * 60 * 1000;

export function Checkout() {
  const [method, setMethod] = useState("saved");
  const [card, setCard] = useState(emptyCard);
  const [since, setSince] = useState(Date.now);
  const { state, run } = useFeedback();
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  const code = (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
    >
      <strong>휴대폰으로 스캔</strong>
      <span>앱을 열고 이 코드를 스캔해 결제하세요.</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>결제 수단</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name="Visa 끝자리 4242"
          note="유효기간 08/29"
        />
        <PaymentMethod value="card" kind="card" name="새 카드 추가">
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          기기에서 결제를 승인해 주세요.
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          기기에서 결제를 승인해 주세요.
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          기기에서 결제를 승인해 주세요.
        </PaymentMethod>
        <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />}>
          {code}
        </PaymentMethod>
        <PaymentMethod
          value="wechat-pay"
          kind="wechat-pay"
          mark={<WeChatPayMark />}
        >
          {code}
        </PaymentMethod>
        <PaymentMethod value="bank" kind="bank" note="영업일 기준 1~2일 소요">
          주문이 접수되면 입금 계좌를 안내해 드립니다. 3일 안에 입금해 주세요.
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note="3일 이내 결제">
          <Field>
            <FieldLabel>휴대폰 번호</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder="010-1234-5678"
              style={{ width: 220 }}
            />
            <FieldMessage>
              편의점 계산대에서 보여 줄 결제 번호를 문자로 보내 드립니다.
            </FieldMessage>
          </Field>
        </PaymentMethod>
      </PaymentMethodList>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
        }}
      >
        <span>결제 금액</span>
        <strong style={{ fontSize: "var(--text-title)" }}>38,000원</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        38,000원 결제
      </FeedbackButton>
    </Card>
  );
}`,basic:`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Basic() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="bank" kind="bank" note="영업일 기준 1~2일 소요" />
      <PaymentMethod value="cash" kind="cash" note="3일 이내 결제" />
    </PaymentMethodList>
  );
}`,"in-japan":`import { useState } from "react";
import { AmazonPayMark, ApplePayMark, GooglePayMark } from "./ui/payment-marks";
import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InJapan() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="ja"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="d-barai" kind="d-barai" mark={<DBaraiMark />} />
      <PaymentMethod value="au-pay" kind="au-pay" mark={<AuPayMark />} />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="famipay" kind="famipay" mark={<FamiPayMark />} />
      <PaymentMethod value="id" kind="id" mark={<IdMark />} />
      <PaymentMethod value="quicpay" kind="quicpay" mark={<QuicPayMark />} />
      <PaymentMethod
        value="rakuten-edy"
        kind="rakuten-edy"
        mark={<EdyMark />}
      />
      <PaymentMethod value="nanaco" kind="nanaco" mark={<NanacoMark />} />
      <PaymentMethod value="docomo" kind="docomo" mark={<DocomoMark />} />
      <PaymentMethod value="au" kind="au" mark={<AuMark />} />
      <PaymentMethod value="softbank" kind="softbank" mark={<SoftBankMark />} />
      <PaymentMethod value="cash" kind="cash" />
      <PaymentMethod value="bank" kind="bank" />
      <PaymentMethod value="cash-on-delivery" kind="cash-on-delivery" />
    </PaymentMethodList>
  );
}`,"in-china":`import { useState } from "react";
import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InChina() {
  const [method, setMethod] = useState("wechat-pay");
  return (
    <PaymentMethodList
      locale="zh-CN"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod
        value="wechat-pay"
        kind="wechat-pay"
        mark={<WeChatPayMark />}
      />
      <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />} />
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="e-cny" kind="e-cny" mark={<ECnyMark />} />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,"in-united-states":`import { useState } from "react";
import {
  AmazonPayMark,
  ApplePayMark,
  GooglePayMark,
  PayPalMark,
} from "./ui/payment-marks";
import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function InUnitedStates() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      locale="en-US"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="apple-pay"
        kind="apple-pay"
        mark={<ApplePayMark />}
      />
      <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
      />
      <PaymentMethod value="shop-pay" kind="shop-pay" mark={<ShopPayMark />} />
      <PaymentMethod value="venmo" kind="venmo" mark={<VenmoMark />} />
      <PaymentMethod
        value="cash-app-pay"
        kind="cash-app-pay"
        mark={<CashAppPayMark />}
      />
      <PaymentMethod
        value="amazon-pay"
        kind="amazon-pay"
        mark={<AmazonPayMark />}
      />
      <PaymentMethod value="klarna" kind="klarna" mark={<KlarnaMark />} />
      <PaymentMethod value="affirm" kind="affirm" mark={<AffirmMark />} />
      <PaymentMethod value="gift-card" kind="gift-card" />
      <PaymentMethod value="bank" kind="bank" />
    </PaymentMethodList>
  );
}`,"last-used":`import { useState } from "react";
import {
  MerpayMark,
  PayPayMark,
  RakutenPayMark,
} from "./ui/payment-marks-japan";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function LastUsed() {
  const [method, setMethod] = useState("merpay");
  return (
    <PaymentMethodList
      locale="ja"
      lastUsed="merpay"
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
      <PaymentMethod
        value="rakuten-pay"
        kind="rakuten-pay"
        mark={<RakutenPayMark />}
      />
      <PaymentMethod value="merpay" kind="merpay" mark={<MerpayMark />} />
    </PaymentMethodList>
  );
}`,"brand-marks":`import {
  AmazonPayMark,
  AmexMark,
  ApplePayMark,
  DinersMark,
  DiscoverMark,
  GooglePayMark,
  JcbMark,
  MastercardMark,
  PayPalMark,
  UnionPayMark,
  VisaMark,
} from "./ui/payment-marks";

export function BrandMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <VisaMark form="full" aria-label="Visa" />
      <MastercardMark form="full" aria-label="Mastercard" />
      <JcbMark form="full" aria-label="JCB" />
      <UnionPayMark form="full" aria-label="UnionPay" />
      <AmexMark form="full" aria-label="American Express" />
      <DinersMark form="full" aria-label="Diners Club" />
      <DiscoverMark form="full" aria-label="Discover" />
      <ApplePayMark form="full" aria-label="Apple Pay" />
      <GooglePayMark form="full" aria-label="Google Pay" />
      <PayPalMark form="full" aria-label="PayPal" />
      <AmazonPayMark form="full" aria-label="Amazon Pay" />
    </div>
  );
}`,"marks-in-japan":`import {
  AuMark,
  AuPayMark,
  DBaraiMark,
  DocomoMark,
  EdyMark,
  FamiPayMark,
  IdMark,
  MerpayMark,
  NanacoMark,
  PayPayMark,
  QuicPayMark,
  RakutenPayMark,
  SoftBankMark,
} from "./ui/payment-marks-japan";

export function MarksInJapan() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PayPayMark form="full" aria-label="PayPay" />
      <RakutenPayMark form="full" aria-label="Rakuten Pay" />
      <DBaraiMark form="full" aria-label="d Barai" />
      <AuPayMark form="full" aria-label="au PAY" />
      <MerpayMark form="full" aria-label="Merpay" />
      <FamiPayMark form="full" aria-label="FamiPay" />
      <IdMark form="full" aria-label="iD" />
      <QuicPayMark form="full" aria-label="QUICPay" />
      <EdyMark form="full" aria-label="Rakuten Edy" />
      <NanacoMark form="full" aria-label="nanaco" />
      <DocomoMark form="full" aria-label="docomo" />
      <AuMark form="full" aria-label="au" />
      <SoftBankMark form="full" aria-label="SoftBank" />
    </div>
  );
}`,"marks-in-china":`import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";

export function MarksInChina() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <AlipayMark form="full" aria-label="Alipay" />
      <WeChatPayMark form="full" aria-label="WeChat Pay" />
      <ECnyMark form="full" aria-label="e-CNY" />
    </div>
  );
}`,"marks-in-united-states":`import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "./ui/payment-marks-us";

export function MarksInUnitedStates() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <ShopPayMark form="full" aria-label="Shop Pay" />
      <VenmoMark form="full" aria-label="Venmo" />
      <CashAppPayMark form="full" aria-label="Cash App Pay" />
      <KlarnaMark form="full" aria-label="Klarna" />
      <AffirmMark form="full" aria-label="Affirm" />
    </div>
  );
}`,"point-marks":`import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "./ui/point-marks";

export function PointMarks() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-10) var(--space-12)",
        maxWidth: 520,
      }}
    >
      <PontaMark form="full" aria-label="Ponta" />
      <DPointMark form="full" aria-label="d POINT" />
      <RakutenPointMark form="full" aria-label="Rakuten Point" />
      <VPointMark form="full" aria-label="V Point" />
    </div>
  );
}`,"without-brand":`import { Icon } from "./ui/icon";
import {
  BankTransferIcon,
  CashOnDeliveryIcon,
  ConvenienceStoreIcon,
  GiftCardIcon,
  MemberCardIcon,
  PhoneBillIcon,
  RedeemCodeIcon,
} from "./ui/payment-icons";

export function WithoutBrand() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto 1fr",
        alignItems: "center",
        gap: "var(--space-8) var(--space-5)",
        width: 380,
      }}
    >
      <Icon icon={ConvenienceStoreIcon} size={20} />
      편의점 결제
      <Icon icon={BankTransferIcon} size={20} />
      계좌이체
      <Icon icon={CashOnDeliveryIcon} size={20} />
      현금 착불
      <Icon icon={PhoneBillIcon} size={20} />
      휴대폰 결제
      <Icon icon={GiftCardIcon} size={20} />
      기프트카드
      <Icon icon={MemberCardIcon} size={20} />
      멤버십 카드
      <Icon icon={RedeemCodeIcon} size={20} />
      교환 코드
    </div>
  );
}`,"mark-forms":`import { PayPayMark } from "./ui/payment-marks-japan";

export function MarkForms() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PayPayMark form="compact" aria-label="PayPay" />
      <PayPayMark form="full" aria-label="PayPay" />
    </div>
  );
}`,"mark-tones":`import { MastercardMark } from "./ui/payment-marks";

export function MarkTones() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <MastercardMark tone="color" aria-label="Mastercard" />
      <MastercardMark tone="mono" aria-label="Mastercard" />
    </div>
  );
}`,"list-tones":`import { useState } from "react";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function ListTones() {
  const [method, setMethod] = useState("apple-pay");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentMethodList
        markTone="auto"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="color"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="mono"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        />
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        />
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
      </PaymentMethodList>
    </div>
  );
}`,"own-mark":`import { useState } from "react";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function OwnMark() {
  const [method, setMethod] = useState("kinako");
  const mark = (
    <svg viewBox="0 0 52 32" aria-hidden>
      <rect width="52" height="32" rx="9" fill="var(--color-ink)" />
      <path
        d="M17 9v14M17 17l8-8M20 14l6 9M31 23V9h4a4.5 4.5 0 0 1 0 9h-4"
        fill="none"
        stroke="var(--color-on-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="kinako"
        mark={mark}
        name="키나코페이"
        note="잔액 52,000원"
      />
    </PaymentMethodList>
  );
}`,"qr-code":`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function QrCode() {
  const [since, setSince] = useState(Date.now);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>휴대폰으로 스캔</strong>
      <span>앱을 열고 이 코드를 스캔해 결제하세요.</span>
    </PaymentCode>
  );
}`,"expired-code":`import { useState } from "react";
import { PaymentCode } from "./ui/payment-code";

const holdsMs = 5 * 60 * 1000;

export function ExpiredCode() {
  const [since, setSince] = useState(() => Date.now() - holdsMs);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>휴대폰으로 스캔</strong>
      <span>앱을 열고 이 코드를 스캔해 결제하세요.</span>
    </PaymentCode>
  );
}`,disabled:`import { useState } from "react";
import { GooglePayMark } from "./ui/payment-marks";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";

export function Disabled() {
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod
        value="google-pay"
        kind="google-pay"
        mark={<GooglePayMark />}
        note="이 주문에서는 사용할 수 없습니다"
        disabled
      />
    </PaymentMethodList>
  );
}`}};export{e as default};