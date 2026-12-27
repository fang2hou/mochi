import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { PaymentCard } from "../../registry/ui/payment-card";
import {
  emptyCard,
  PaymentCardForm,
} from "../../registry/ui/payment-card-fields";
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
  title: { ja: "決済カード", zh: "银行卡", en: "Payment card" },
  group: "inputs",
  order: 18,
};

export const texts = defineTexts({
  ja: {
    form: "カード入力フォーム",
    formNote:
      "入力内容がそのままカードに反映されます。プロトタイプ専用のため、本番環境では決済サービスのホスト型フィールドを使ってください。",
    hosted: "ホスト型フィールドとの連携",
    hostedNote:
      "ホスト型フィールドからはカード番号を取得できないため、判別されたブランドとフォーカス中の項目をnetworkとfocusに渡します。",
    networks: "カードブランド",
    networksNote:
      "カード番号からブランドを判別し、マーク、色合い、桁の区切り、セキュリティコードの桁数を切り替えます。",
    code: "セキュリティコード",
    codeNote:
      'focus="code"でカードが裏返ります。Amexのみコードが表面にあります。',
    saved: "登録済みカード",
    savedNote: "last4を渡すと下4桁だけを表示します。",
    selected: "選択中",
    expired: "期限切れ",
    sizes: "サイズ",
    list: "リスト表示",
    listNote: 'リストの行に収めるにはsize="mini"を使います。',
    custom: "色とマークの変更",
    customNote:
      "colorでカードの色を指定し、標準のマークの代わりに独自のアイコンや画像をmarksに渡せます。",
    errors: "エラー表示",
    numberError: "カード番号を確認してください",
    expiryError: "このカードは有効期限が切れています",
    holder: "YUI SATO",
    work: "法人カード",
    private: "個人カード",
    expires: "2029年8月まで",
    ended: "2026年3月で期限切れ",
    expiredBadge: "期限切れ",
    pay: "¥4,800を支払う",
    advice: "必要な情報だけを見せる",
    adviceDo: "登録済みのカードは下4桁だけを表示します。",
    adviceDont: "登録後にカード番号の全桁を再表示しないようにします。",
    accepted: "Accepted networks",
    acceptedNote:
      "Until the number is recognized, the marks of the networks in accepted stand in a row. An empty list removes them.",
  },
  zh: {
    form: "填卡表单",
    formNote:
      "PaymentCardForm 会随输入实时同步卡面，仅用于原型演示；正式环境请接入支付服务商的托管输入框。",
    hosted: "配合托管输入框",
    hostedNote:
      "托管输入框不会暴露卡号，将它返回的卡组织和当前聚焦字段传给 network 和 focus 即可。",
    networks: "卡组织",
    networksNote:
      "组件根据卡号识别卡组织，自动切换标识、卡面色调、号段分隔与安全码位数。",
    code: "安全码",
    codeNote: '传入 focus="code" 时卡面翻转至背面；运通卡的安全码印在正面。',
    saved: "已保存的卡",
    savedNote: "传入 last4 只展示卡号后四位。",
    selected: "已选中",
    expired: "已过期",
    sizes: "尺寸",
    list: "列表项",
    listNote: 'size="mini" 适合嵌入列表行内。',
    custom: "自定义颜色与标识",
    customNote: "color 设置卡面底色，marks 可用自定义图案替换默认标识。",
    errors: "校验错误",
    numberError: "请核对卡号",
    expiryError: "该卡已过期",
    holder: "ZHOU LIN",
    work: "公司卡",
    private: "个人卡",
    expires: "有效期至 08/29",
    ended: "已于 03/26 过期",
    expiredBadge: "已过期",
    pay: "支付 ¥128.00",
    advice: "只展示必要信息",
    adviceDo: "已保存的银行卡只显示后四位。",
    adviceDont: "不要再次展示完整卡号。",
    accepted: "Accepted networks",
    acceptedNote:
      "Until the number is recognized, the marks of the networks in accepted stand in a row. An empty list removes them.",
  },
  en: {
    form: "Card form",
    formNote:
      "PaymentCardForm mirrors each field as it is typed. Use it for prototypes, and switch to your payment provider’s hosted fields in production.",
    hosted: "With hosted fields",
    hostedNote:
      "Hosted fields keep the card number private. Pass the detected network and active field via network and focus.",
    networks: "Networks",
    networksNote:
      "The network is detected from the number and sets the card’s mark, tone, digit grouping, and code length.",
    code: "Security code",
    codeNote:
      'focus="code" flips the card over, except on Amex where the code stays on the front.',
    saved: "Saved card",
    savedNote: "Pass last4 to show only the last four digits.",
    selected: "Selected",
    expired: "Expired",
    sizes: "Sizes",
    list: "In a list",
    listNote: 'size="mini" fits inside a list row.',
    custom: "Custom color and mark",
    customNote:
      "color sets the card color, and marks accepts custom artwork in place of the built-in marks.",
    errors: "Errors",
    numberError: "Check the card number",
    expiryError: "This card has expired",
    holder: "Emma Clark",
    work: "Work card",
    private: "Personal card",
    expires: "Expires 08/29",
    ended: "Expired 03/26",
    expiredBadge: "Expired",
    pay: "Pay £48.00",
    advice: "Show only what is needed",
    adviceDo: "Show only the last four digits of a saved card.",
    adviceDont: "Never show the full card number again.",
    accepted: "Accepted networks",
    acceptedNote:
      "Until the number is recognized, the marks of the networks in accepted stand in a row. An empty list removes them.",
  },
});

function CardForm() {
  const t = useTexts(texts);
  const [card, setCard] = useState(emptyCard);
  const { state, run } = useFeedback();
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FeedbackButton
        tone="primary"
        feedback={state}
        style={{ justifySelf: "end" }}
        onClick={() => void run(pay)}
      >
        {t.pay}
      </FeedbackButton>
    </div>
  );
}

function HostedFields() {
  const t = useTexts(texts);
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name={t.holder}
      focus="expiry"
      style={{ width: 340 }}
    />
  );
}

function Networks() {
  const t = useTexts(texts);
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
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name={t.holder}
        expiry="0829"
        style={{ width: 272 }}
      />
    </div>
  );
}

function AcceptedNetworks() {
  return (
    <PaymentCard
      number="••••"
      accepted={["visa", "mastercard", "amex", "diners", "discover"]}
      style={{ width: 340 }}
    />
  );
}

function SecurityCode() {
  const t = useTexts(texts);
  return (
    <Variants by="network" wide>
      <PaymentCard
        network="visa"
        number="4242424242424242"
        name={t.holder}
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name={t.holder}
        expiry="0829"
        code="1234"
        focus="code"
        style={{ width: 272 }}
      />
    </Variants>
  );
}

function Saved() {
  const t = useTexts(texts);
  return (
    <PaymentCard
      network="jcb"
      last4="0505"
      name={t.holder}
      expiry="0829"
      style={{ width: 300 }}
    />
  );
}

function Selected() {
  const t = useTexts(texts);
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name={t.holder}
      expiry="0829"
      selected
      style={{ width: 300 }}
    />
  );
}

function ExpiredCard() {
  const t = useTexts(texts);
  return (
    <PaymentCard
      network="mastercard"
      last4="4444"
      name={t.holder}
      expiry="0326"
      expired
      style={{ width: 300 }}
    />
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <PaymentCard
        size="regular"
        network="visa"
        last4="4242"
        name={t.holder}
        expiry="0829"
        style={{ width: 300 }}
      />
      <PaymentCard size="mini" network="visa" last4="4242" />
    </Variants>
  );
}

function InList() {
  const t = useTexts(texts);
  return (
    <List style={{ width: 380 }}>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="visa" last4="4242" selected />
          <ListText title={t.work} description={t.expires} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title={t.private} description={t.ended} />
          <Badge tone="danger">{t.expiredBadge}</Badge>
        </ListRow>
      </ListItem>
    </List>
  );
}

function CustomLook() {
  const t = useTexts(texts);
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
      name={t.holder}
      expiry="0829"
      color="var(--color-accent-fill)"
      marks={{ visa: mark }}
      style={{ width: 300 }}
    />
  );
}

function WithErrors() {
  const t = useTexts(texts);
  const [card, setCard] = useState({
    number: "4242424242424243",
    name: t.holder,
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{ number: t.numberError, expiry: t.expiryError }}
      style={{ width: 720 }}
    />
  );
}

export default function PaymentCardDemo() {
  const t = useTexts(texts);
  return (
    <Examples showsMarks>
      <Example title={t.form} note={t.formNote} of={CardForm} />
      <Example title={t.hosted} note={t.hostedNote} of={HostedFields} />
      <Example title={t.networks} note={t.networksNote} of={Networks} />
      <Example title={t.accepted} note={t.acceptedNote} of={AcceptedNetworks} />
      <Example title={t.code} note={t.codeNote} of={SecurityCode} />
      <Example title={t.saved} note={t.savedNote} of={Saved} />
      <Example title={t.selected} of={Selected} />
      <Example title={t.expired} of={ExpiredCard} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.list} note={t.listNote} ground="desk" of={InList} />
      <Example title={t.custom} note={t.customNote} of={CustomLook} />
      <Example title={t.errors} of={WithErrors} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <PaymentCard
            network="visa"
            last4="4242"
            name={t.holder}
            expiry="0829"
            tilt={false}
          />
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <PaymentCard
            number="4242424242424242"
            name={t.holder}
            expiry="0829"
            tilt={false}
          />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
