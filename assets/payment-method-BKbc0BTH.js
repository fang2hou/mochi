var e={texts:{checkout:`結帳付款`,checkoutNote:`點選後會原地展開對應內容，並依語系將當地常用的付款方式排在前面。`,basic:`基本用法`,marks:`卡片與國際支付標誌`,marksNote:`從 payment-marks 匯入標誌後，可透過 mark 傳給單一項目；未指定時會顯示通用圖示。`,code:`付款 QR Code`,codeNote:`until 設定有效期限，使用者點擊重新產生時會觸發 onRenew。`,expiredCode:`已過期的 QR Code`,orderNote:`設為 byLocale={false} 可維持自訂的排列順序。`,disabled:`停用狀態`,total:`總計`,sum:`NT$1,280`,pay:`付款 NT$1,280`,savedName:`Visa 末四碼 4242`,savedNote:`08/29 到期`,addCard:`新增卡片`,scan:`使用手機掃描`,scanNote:`開啟支付 App 掃描條碼即可完成付款。`,openApp:`請在裝置上確認付款。`,bankNote:`下單後將提供轉帳帳號，請於 3 天內完成匯款。`,phone:`手機號碼`,phoneSample:`0912-345-678`,phoneNote:`繳費代碼將以簡訊傳送，請至超商機台或櫃檯繳費。`,bankTime:`約 1 至 2 個營業日入帳`,cashTime:`請於 3 天內繳費`,ownName:`青禾支付`,ownNote:`餘額 NT$2,500`,unavailable:`此訂單不適用`,advice:`保持清單精簡`,adviceDo:`優先列出常用付款方式，其餘收合起來。`,adviceDont:`不要一次攤開所有付款方式。`,ownMark:`自訂標誌`,ownMarkNote:`mark 可傳入任何圖示或圖片，取代預設標誌。`,markForms:`圖形與完整標誌`,markTones:`品牌色與單色`,listTones:`清單中的標誌顏色`,listTonesNote:`標誌預設在游標移入或選取時顯示品牌色；透過 markTone 可固定為品牌色或單色。`,inJapan:`日本`,inJapanNote:`其餘付款方式超過 5 種時，會收合至「其他付款方式」。`,inChina:`中國`,inUnitedStates:`美國`,lastUsed:`上次使用排在最前`,lastUsedNote:`將上次使用的付款方式 value 傳入 lastUsed。`,marksInJapan:`日本支付標誌`,marksInChina:`中國支付標誌`,marksInUnitedStates:`美國支付標誌`,pointMarks:`日本點數標誌`,withoutBrand:`通用付款圖示`,withoutBrandNote:`可從 payment-icons 匯入。`,store:`超商付款`,transfer:`銀行轉帳`,onDelivery:`貨到付款`,phoneBill:`電信帳單`,giftCard:`禮品卡`,memberCard:`會員卡`,redeemCode:`兌換碼`,title:`付款方式`},code:{checkout:`import { useState } from "react";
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
      <strong>使用手機掃描</strong>
      <span>開啟支付 App 掃描條碼即可完成付款。</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>付款方式</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name="Visa 末四碼 4242"
          note="08/29 到期"
        />
        <PaymentMethod value="card" kind="card" name="新增卡片">
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          請在裝置上確認付款。
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          請在裝置上確認付款。
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          請在裝置上確認付款。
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
        <PaymentMethod value="bank" kind="bank" note="約 1 至 2 個營業日入帳">
          下單後將提供轉帳帳號，請於 3 天內完成匯款。
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note="請於 3 天內繳費">
          <Field>
            <FieldLabel>手機號碼</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder="0912-345-678"
              style={{ width: 220 }}
            />
            <FieldMessage>
              繳費代碼將以簡訊傳送，請至超商機台或櫃檯繳費。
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
        <span>總計</span>
        <strong style={{ fontSize: "var(--text-title)" }}>NT$1,280</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        付款 NT$1,280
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
      <PaymentMethod value="bank" kind="bank" note="約 1 至 2 個營業日入帳" />
      <PaymentMethod value="cash" kind="cash" note="請於 3 天內繳費" />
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
      超商付款
      <Icon icon={BankTransferIcon} size={20} />
      銀行轉帳
      <Icon icon={CashOnDeliveryIcon} size={20} />
      貨到付款
      <Icon icon={PhoneBillIcon} size={20} />
      電信帳單
      <Icon icon={GiftCardIcon} size={20} />
      禮品卡
      <Icon icon={MemberCardIcon} size={20} />
      會員卡
      <Icon icon={RedeemCodeIcon} size={20} />
      兌換碼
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
        name="青禾支付"
        note="餘額 NT$2,500"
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
      <strong>使用手機掃描</strong>
      <span>開啟支付 App 掃描條碼即可完成付款。</span>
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
      <strong>使用手機掃描</strong>
      <span>開啟支付 App 掃描條碼即可完成付款。</span>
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
        note="此訂單不適用"
        disabled
      />
    </PaymentMethodList>
  );
}`}};export{e as default};