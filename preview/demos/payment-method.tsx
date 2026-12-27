import { useState } from "react";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { PaymentCard } from "../../registry/ui/payment-card";
import {
  emptyCard,
  PaymentCardForm,
} from "../../registry/ui/payment-card-fields";
import { PaymentCode } from "../../registry/ui/payment-code";
import {
  AlipayMark,
  AmexMark,
  ApplePayMark,
  DinersMark,
  DiscoverMark,
  GooglePayMark,
  JcbMark,
  MastercardMark,
  PayPalMark,
  PayPayMark,
  UnionPayMark,
  VisaMark,
  WeChatPayMark,
} from "../../registry/ui/payment-marks";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../../registry/ui/payment-method";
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
    marks: "ブランドマーク",
    marksNote:
      "A row with a known kind shows its mark automatically. Standalone marks come from payment-marks.",
    code: "QRコード",
    codeNote:
      "untilに有効期限を指定します。再発行が押されるとonRenewが呼ばれます。",
    expiredCode: "期限切れのQRコード",
    order: "地域ごとの並び順",
    orderNote: "指定した順番をそのまま使うにはbyLocale={false}を渡します。",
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
    markForms: "Symbol or full mark",
    markTones: "Brand colors or a single color",
    listTones: "Mark colors in the list",
    listTonesNote:
      "By default, marks take on their colors on hover and when selected. markTone keeps one version.",
    title: "支払い方法",
  },
  zh: {
    checkout: "收银台",
    checkoutNote: "选中的方式会在原地展开，当前地区常用的支付方式排在前面。",
    basic: "基础用法",
    marks: "品牌标识",
    marksNote:
      "A row with a known kind shows its mark automatically. Standalone marks come from payment-marks.",
    code: "付款二维码",
    codeNote: "until 指定过期时刻，用户点击刷新时触发 onRenew。",
    expiredCode: "过期二维码",
    order: "按地区排序",
    orderNote: "设为 byLocale={false} 可保留传入时的排列顺序。",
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
    markForms: "Symbol or full mark",
    markTones: "Brand colors or a single color",
    listTones: "Mark colors in the list",
    listTonesNote:
      "By default, marks take on their colors on hover and when selected. markTone keeps one version.",
    title: "支付方式",
  },
  en: {
    checkout: "Checkout",
    checkoutNote:
      "The selected method opens in place, with common options for the locale listed first.",
    basic: "Basic",
    marks: "Brand marks",
    marksNote:
      "A row with a known kind shows its mark automatically. Standalone marks come from payment-marks.",
    code: "QR code",
    codeNote:
      "until sets when the code expires, and onRenew runs when the user asks for a fresh one.",
    expiredCode: "Expired QR code",
    order: "Order by locale",
    orderNote: "Pass byLocale={false} to keep the order you supply.",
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
    markTones: "Brand colors or a single color",
    listTones: "Mark colors in the list",
    listTonesNote:
      "By default, marks take on their colors on hover and when selected. markTone keeps one version.",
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
        <PaymentMethod value="apple-pay" kind="apple-pay">
          {t.openApp}
        </PaymentMethod>
        <PaymentMethod value="google-pay" kind="google-pay">
          {t.openApp}
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal">
          {t.openApp}
        </PaymentMethod>
        <PaymentMethod value="paypay" kind="paypay">
          {code}
        </PaymentMethod>
        <PaymentMethod value="alipay" kind="alipay">
          {code}
        </PaymentMethod>
        <PaymentMethod value="wechat-pay" kind="wechat-pay">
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
      <PayPayMark form="full" aria-label="PayPay" />
      <AlipayMark form="full" aria-label="Alipay" />
      <WeChatPayMark form="full" aria-label="WeChat Pay" />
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
        <PaymentMethod value="apple-pay" kind="apple-pay" />
        <PaymentMethod value="google-pay" kind="google-pay" />
        <PaymentMethod value="paypal" kind="paypal" />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="color"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod value="apple-pay" kind="apple-pay" />
        <PaymentMethod value="google-pay" kind="google-pay" />
        <PaymentMethod value="paypal" kind="paypal" />
      </PaymentMethodList>
      <PaymentMethodList
        markTone="mono"
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod value="apple-pay" kind="apple-pay" />
        <PaymentMethod value="google-pay" kind="google-pay" />
        <PaymentMethod value="paypal" kind="paypal" />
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

function ByLocale() {
  const [method, setMethod] = useState("card");
  return (
    <Variants by="locale" wide>
      <PaymentMethodList
        locale="ja"
        shown={3}
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod value="card" kind="card" />
        <PaymentMethod value="google-pay" kind="google-pay" />
        <PaymentMethod value="wechat-pay" kind="wechat-pay" />
        <PaymentMethod value="paypay" kind="paypay" />
        <PaymentMethod value="cash" kind="cash" />
      </PaymentMethodList>
      <PaymentMethodList
        locale="zh-CN"
        shown={3}
        value={method}
        onValueChange={setMethod}
      >
        <PaymentMethod value="card" kind="card" />
        <PaymentMethod value="google-pay" kind="google-pay" />
        <PaymentMethod value="wechat-pay" kind="wechat-pay" />
        <PaymentMethod value="alipay" kind="alipay" />
        <PaymentMethod value="cash" kind="cash" />
      </PaymentMethodList>
    </Variants>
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
      <Example title={t.marks} note={t.marksNote} of={BrandMarks} />
      <Example title={t.markForms} of={MarkForms} />
      <Example title={t.markTones} of={MarkTones} />
      <Example title={t.listTones} note={t.listTonesNote} of={ListTones} />
      <Example title={t.ownMark} note={t.ownMarkNote} of={OwnMark} />
      <Example title={t.code} note={t.codeNote} of={QrCode} />
      <Example title={t.expiredCode} of={ExpiredCode} />
      <Example title={t.order} note={t.orderNote} of={ByLocale} />
      <Example title={t.disabled} of={Disabled} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <PaymentMethodList value={short} onValueChange={setShort} shown={3}>
            <PaymentMethod value="card" kind="card" />
            <PaymentMethod value="apple-pay" kind="apple-pay" />
            <PaymentMethod value="google-pay" kind="google-pay" />
            <PaymentMethod value="bank" kind="bank" />
            <PaymentMethod value="cash" kind="cash" />
          </PaymentMethodList>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <PaymentMethodList value={long} onValueChange={setLong} shown={9}>
            <PaymentMethod value="card" kind="card" />
            <PaymentMethod value="apple-pay" kind="apple-pay" />
            <PaymentMethod value="google-pay" kind="google-pay" />
            <PaymentMethod value="paypay" kind="paypay" />
            <PaymentMethod value="alipay" kind="alipay" />
            <PaymentMethod value="wechat-pay" kind="wechat-pay" />
            <PaymentMethod value="bank" kind="bank" />
            <PaymentMethod value="cash" kind="cash" />
          </PaymentMethodList>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
