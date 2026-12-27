import { useState } from "react";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { PaymentCard } from "../../registry/ui/payment-card";
import {
  emptyCard,
  PaymentCardForm,
} from "../../registry/ui/payment-card-fields";
import { PaymentCode } from "../../registry/ui/payment-code";
import {
  BankTransferIcon,
  CashOnDeliveryIcon,
  ConvenienceStoreIcon,
  GiftCardIcon,
  MemberCardIcon,
  PhoneBillIcon,
  RedeemCodeIcon,
} from "../../registry/ui/payment-icons";
import {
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
} from "../../registry/ui/payment-marks";
import {
  AlipayMark,
  ECnyMark,
  WeChatPayMark,
} from "../../registry/ui/payment-marks-china";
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
} from "../../registry/ui/payment-marks-japan";
import {
  AffirmMark,
  CashAppPayMark,
  KlarnaMark,
  ShopPayMark,
  VenmoMark,
} from "../../registry/ui/payment-marks-us";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../../registry/ui/payment-method";
import {
  DPointMark,
  PontaMark,
  RakutenPointMark,
  VPointMark,
} from "../../registry/ui/point-marks";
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
  title: { ja: "支払い方法", zh: "支付方式", en: "Payment method" },
  group: "inputs",
  order: 19,
};

export const texts = defineTexts({
  ja: {
    checkout: "決済画面",
    checkoutNote:
      "選択した支払い方法がその場で開き、地域でよく使われる方法が先に並びます。",
    basic: "基本",
    marks: "Card and international marks",
    marksNote:
      "Import marks from payment-marks and pass the symbol to a row with mark. Without one, the row shows a plain icon.",
    code: "QRコード",
    codeNote:
      "untilに有効期限を指定します。再発行が押されるとonRenewが呼ばれます。",
    expiredCode: "期限切れのQRコード",
    orderNote: "Set byLocale={false} to keep your own order.",
    disabled: "無効状態",
    total: "合計",
    sum: "¥4,800",
    pay: "¥4,800を支払う",
    savedName: "Visa 下4桁 4242",
    savedNote: "2029年8月まで",
    addCard: "新しいカードを追加",
    scan: "スマートフォンで読み取る",
    scanNote: "アプリを開き、このコードを読み取って支払います。",
    openApp: "端末側で支払いを確定します。",
    bankNote: "注文後に振込先をお送りします。3日以内にお振り込みください。",
    phone: "電話番号",
    phoneSample: "090-1234-5678",
    phoneNote: "店頭での支払いに使う受付番号をSMSでお送りします。",
    bankTime: "入金確認まで1〜2営業日",
    cashTime: "3日以内にお支払い",
    ownName: "きなこペイ",
    ownNote: "残高 ¥6,250",
    unavailable: "この注文では利用できません",
    advice: "選択肢を絞って見せる",
    adviceDo: "よく使われる支払い方法を先に出し、残りは折りたたんでおきます。",
    adviceDont: "すべての支払い方法を最初から一度に並べないようにします。",
    ownMark: "独自のマーク",
    ownMarkNote:
      "標準のマークの代わりに、任意のアイコンや画像をmarkに渡せます。",
    markForms: "シンボルのみと文字付き",
    markTones: "ブランドカラーと単色",
    listTones: "リストでのマークの色",
    listTonesNote:
      "標準ではホバー時と選択中のみ色が付きます。markToneでブランドカラーまたは単色に固定できます。",
    inJapan: "Japan",
    inJapanNote:
      "When more than five are left over, they are grouped under “More ways to pay”.",
    inChina: "China",
    inUnitedStates: "United States",
    lastUsed: "Last used first",
    lastUsedNote: "Pass the value of the method used last time as lastUsed.",
    marksInJapan: "Marks in Japan",
    marksInChina: "Marks in China",
    marksInUnitedStates: "Marks in the United States",
    pointMarks: "Point programs in Japan",
    withoutBrand: "Icons without a brand",
    withoutBrandNote: "They come from payment-icons.",
    store: "Convenience store",
    transfer: "Bank transfer",
    onDelivery: "Cash on delivery",
    phoneBill: "Phone bill",
    giftCard: "Gift card",
    memberCard: "Membership card",
    redeemCode: "Redeem code",
    title: "支払い方法",
  },
  zh: {
    checkout: "收银台",
    checkoutNote: "选中的方式会在原地展开，当前地区常用的支付方式排在前面。",
    basic: "基础用法",
    marks: "Card and international marks",
    marksNote:
      "Import marks from payment-marks and pass the symbol to a row with mark. Without one, the row shows a plain icon.",
    code: "付款二维码",
    codeNote: "until 指定过期时刻，用户点击刷新时触发 onRenew。",
    expiredCode: "过期二维码",
    orderNote: "Set byLocale={false} to keep your own order.",
    disabled: "禁用状态",
    total: "合计",
    sum: "¥128.00",
    pay: "支付 ¥128.00",
    savedName: "尾号 4242 的 Visa 卡",
    savedNote: "有效期至 08/29",
    addCard: "添加新银行卡",
    scan: "手机扫码支付",
    scanNote: "打开对应客户端扫描二维码完成付款。",
    openApp: "请在设备上确认这笔付款。",
    bankNote: "提交订单后将发送收款账户信息，请在 3 天内完成转账。",
    phone: "手机号",
    phoneSample: "138 0013 8000",
    phoneNote: "付款码将通过短信发送，到店向店员出示即可。",
    bankTime: "1 至 2 个工作日到账",
    cashTime: "请在 3 天内付款",
    ownName: "青禾钱包",
    ownNote: "余额 ¥260.00",
    unavailable: "当前订单不可用",
    advice: "收起不常用的方式",
    adviceDo: "常用支付方式排在前面，其余收纳到更多选项中。",
    adviceDont: "不要把所有支付方式一次全部铺开。",
    ownMark: "自定义标识",
    ownMarkNote: "mark 可传入任意图标或图片来替换默认标识。",
    markForms: "图形与完整标识",
    markTones: "品牌色与单色",
    listTones: "列表中的标识颜色",
    listTonesNote:
      "标识默认在悬停或选中时显示品牌色，传入 markTone 可固定为品牌色或单色。",
    inJapan: "Japan",
    inJapanNote:
      "When more than five are left over, they are grouped under “More ways to pay”.",
    inChina: "China",
    inUnitedStates: "United States",
    lastUsed: "Last used first",
    lastUsedNote: "Pass the value of the method used last time as lastUsed.",
    marksInJapan: "Marks in Japan",
    marksInChina: "Marks in China",
    marksInUnitedStates: "Marks in the United States",
    pointMarks: "Point programs in Japan",
    withoutBrand: "Icons without a brand",
    withoutBrandNote: "They come from payment-icons.",
    store: "Convenience store",
    transfer: "Bank transfer",
    onDelivery: "Cash on delivery",
    phoneBill: "Phone bill",
    giftCard: "Gift card",
    memberCard: "Membership card",
    redeemCode: "Redeem code",
    title: "支付方式",
  },
  en: {
    checkout: "Checkout",
    checkoutNote:
      "The selected method opens in place, with common options for the locale listed first.",
    basic: "Basic",
    marks: "Card and international marks",
    marksNote:
      "Import marks from payment-marks and pass the symbol to a row with mark. Without one, the row shows a plain icon.",
    code: "QR code",
    codeNote:
      "until sets when the code expires, and onRenew runs when the user asks for a fresh one.",
    expiredCode: "Expired QR code",
    orderNote: "Set byLocale={false} to keep your own order.",
    disabled: "Disabled",
    total: "Total",
    sum: "£48.00",
    pay: "Pay £48.00",
    savedName: "Visa ending 4242",
    savedNote: "Expires 08/29",
    addCard: "Add a new card",
    scan: "Scan with your phone",
    scanNote: "Open the app and scan this code to pay.",
    openApp: "Confirm the payment on your device.",
    bankNote:
      "We’ll send the bank details once you place the order. Please pay within 3 days.",
    phone: "Mobile number",
    phoneSample: "07700 900458",
    phoneNote: "We’ll text you a payment code to show at the counter.",
    bankTime: "Takes 1 to 2 business days",
    cashTime: "Pay within 3 days",
    ownName: "Kinako Pay",
    ownNote: "Balance £62.50",
    unavailable: "Not available for this order",
    advice: "Keep the list short",
    adviceDo: "Put familiar methods first and tuck the rest away.",
    adviceDont: "Don’t list every method upfront.",
    ownMark: "Custom mark",
    ownMarkNote: "mark accepts any icon or image in place of the default mark.",
    markForms: "Symbol or full mark",
    markTones: "Brand colors or single color",
    listTones: "Mark colors in a list",
    listTonesNote:
      "By default, marks show their brand colors on hover and when selected. Pass markTone to keep them always in color or in a single color.",
    inJapan: "Japan",
    inJapanNote:
      "When more than five are left over, they are grouped under “More ways to pay”.",
    inChina: "China",
    inUnitedStates: "United States",
    lastUsed: "Last used first",
    lastUsedNote: "Pass the value of the method used last time as lastUsed.",
    marksInJapan: "Marks in Japan",
    marksInChina: "Marks in China",
    marksInUnitedStates: "Marks in the United States",
    pointMarks: "Point programs in Japan",
    withoutBrand: "Icons without a brand",
    withoutBrandNote: "They come from payment-icons.",
    store: "Convenience store",
    transfer: "Bank transfer",
    onDelivery: "Cash on delivery",
    phoneBill: "Phone bill",
    giftCard: "Gift card",
    memberCard: "Membership card",
    redeemCode: "Redeem code",
    title: "Payment method",
  },
});

const holdsMs = 5 * 60 * 1000;

function Checkout() {
  const t = useTexts(texts);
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
      <strong>{t.scan}</strong>
      <span>{t.scanNote}</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name={t.savedName}
          note={t.savedNote}
        />
        <PaymentMethod value="card" kind="card" name={t.addCard}>
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          {t.openApp}
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          {t.openApp}
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          {t.openApp}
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
        <PaymentMethod value="bank" kind="bank" note={t.bankTime}>
          {t.bankNote}
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note={t.cashTime}>
          <Field>
            <FieldLabel>{t.phone}</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder={t.phoneSample}
              style={{ width: 220 }}
            />
            <FieldMessage>{t.phoneNote}</FieldMessage>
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
        <span>{t.total}</span>
        <strong style={{ fontSize: "var(--text-3xl)" }}>{t.sum}</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        {t.pay}
      </FeedbackButton>
    </Card>
  );
}

function Basic() {
  const t = useTexts(texts);
  const [method, setMethod] = useState("card");
  return (
    <PaymentMethodList
      value={method}
      onValueChange={setMethod}
      style={{ width: 420 }}
    >
      <PaymentMethod value="card" kind="card" />
      <PaymentMethod value="bank" kind="bank" note={t.bankTime} />
      <PaymentMethod value="cash" kind="cash" note={t.cashTime} />
    </PaymentMethodList>
  );
}

function BrandMarks() {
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
}

function MarksInJapan() {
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
}

function MarksInChina() {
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
}

function MarksInUnitedStates() {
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
}

function PointMarks() {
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
}

function WithoutBrand() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto 1fr",
        alignItems: "center",
        gap: "var(--space-8) var(--space-5)",
      }}
    >
      <Icon icon={ConvenienceStoreIcon} size={20} />
      {t.store}
      <Icon icon={BankTransferIcon} size={20} />
      {t.transfer}
      <Icon icon={CashOnDeliveryIcon} size={20} />
      {t.onDelivery}
      <Icon icon={PhoneBillIcon} size={20} />
      {t.phoneBill}
      <Icon icon={GiftCardIcon} size={20} />
      {t.giftCard}
      <Icon icon={MemberCardIcon} size={20} />
      {t.memberCard}
      <Icon icon={RedeemCodeIcon} size={20} />
      {t.redeemCode}
    </div>
  );
}

function MarkForms() {
  return (
    <Variants by="form">
      <PayPayMark form="compact" aria-label="PayPay" />
      <PayPayMark form="full" aria-label="PayPay" />
    </Variants>
  );
}

function MarkTones() {
  return (
    <Variants by="tone">
      <MastercardMark tone="color" aria-label="Mastercard" />
      <MastercardMark tone="mono" aria-label="Mastercard" />
    </Variants>
  );
}

function ListTones() {
  const [method, setMethod] = useState("apple-pay");
  return (
    <Variants by="markTone" wide>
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
    </Variants>
  );
}

function OwnMark() {
  const t = useTexts(texts);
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
        name={t.ownName}
        note={t.ownNote}
      />
    </PaymentMethodList>
  );
}

function QrCode() {
  const t = useTexts(texts);
  const [since, setSince] = useState(Date.now);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>{t.scan}</strong>
      <span>{t.scanNote}</span>
    </PaymentCode>
  );
}

function ExpiredCode() {
  const t = useTexts(texts);
  const [since, setSince] = useState(() => Date.now() - holdsMs);
  return (
    <PaymentCode
      value="https://example.com/pay/8f3k2m"
      since={since}
      until={since + holdsMs}
      onRenew={() => setSince(Date.now())}
      style={{ width: 420 }}
    >
      <strong>{t.scan}</strong>
      <span>{t.scanNote}</span>
    </PaymentCode>
  );
}

function InJapan() {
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
}

function InChina() {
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
}

function InUnitedStates() {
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
}

function LastUsed() {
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
}

function Disabled() {
  const t = useTexts(texts);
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
        note={t.unavailable}
        disabled
      />
    </PaymentMethodList>
  );
}

export default function PaymentMethodDemo() {
  const t = useTexts(texts);
  const [short, setShort] = useState("card");
  const [long, setLong] = useState("card");
  return (
    <Examples showsMarks>
      <Example
        title={t.checkout}
        note={t.checkoutNote}
        ground="desk"
        of={Checkout}
      />
      <Example title={t.basic} of={Basic} />
      <Example title={t.inJapan} note={t.inJapanNote} of={InJapan} />
      <Example title={t.inChina} note={t.orderNote} of={InChina} />
      <Example title={t.inUnitedStates} of={InUnitedStates} />
      <Example title={t.lastUsed} note={t.lastUsedNote} of={LastUsed} />
      <Example title={t.marks} note={t.marksNote} of={BrandMarks} />
      <Example title={t.marksInJapan} of={MarksInJapan} />
      <Example title={t.marksInChina} of={MarksInChina} />
      <Example title={t.marksInUnitedStates} of={MarksInUnitedStates} />
      <Example title={t.pointMarks} of={PointMarks} />
      <Example
        title={t.withoutBrand}
        note={t.withoutBrandNote}
        of={WithoutBrand}
      />
      <Example title={t.markForms} of={MarkForms} />
      <Example title={t.markTones} of={MarkTones} />
      <Example title={t.listTones} note={t.listTonesNote} of={ListTones} />
      <Example title={t.ownMark} note={t.ownMarkNote} of={OwnMark} />
      <Example title={t.code} note={t.codeNote} of={QrCode} />
      <Example title={t.expiredCode} of={ExpiredCode} />
      <Example title={t.disabled} of={Disabled} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <PaymentMethodList value={short} onValueChange={setShort} shown={3}>
            <PaymentMethod value="card" kind="card" />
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
            <PaymentMethod value="bank" kind="bank" />
            <PaymentMethod value="cash" kind="cash" />
          </PaymentMethodList>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <PaymentMethodList value={long} onValueChange={setLong} shown={9}>
            <PaymentMethod value="card" kind="card" />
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
            <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
            <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />} />
            <PaymentMethod
              value="wechat-pay"
              kind="wechat-pay"
              mark={<WeChatPayMark />}
            />
            <PaymentMethod value="bank" kind="bank" />
            <PaymentMethod value="cash" kind="cash" />
          </PaymentMethodList>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
