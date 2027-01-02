import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Au as t,D as n,E as r,Ji as i,Ld as a,Yi as o,b as s,d as c,ju as l,l as u,o as d,p as f,v as p,x as m,y as h}from"./index-glnm_Mig.js";import{i as g,n as _,t as v}from"./form-FEYRNgUe.js";import{t as y}from"./payment-card-m0dhlGem.js";import{n as b,r as x}from"./payment-card-fields-eu4beCPn.js";var S=e(a(),1),C=l(),w={title:{ja:`決済カード`,zh:`银行卡`,en:`Payment card`},group:`shopping`},T=o({ja:{form:`カード入力フォーム`,formNote:`入力内容がそのままカードに反映されます。プロトタイプ専用のため、本番環境では決済サービスのホスト型フィールドを使ってください。`,hosted:`ホスト型フィールドとの連携`,hostedNote:`ホスト型フィールドからはカード番号を取得できないため、判別されたブランドとフォーカス中の項目をnetworkとfocusに渡します。`,networks:`カードブランド`,networksNote:`カード番号からブランドを判別し、マーク、色合い、桁の区切り、セキュリティコードの桁数を切り替えます。`,code:`セキュリティコード`,codeNote:`focus="code"でカードが裏返ります。Amexのみコードが表面にあります。`,saved:`登録済みカード`,savedNote:`last4を渡すと下4桁だけを表示します。`,selected:`選択中`,expired:`期限切れ`,sizes:`サイズ`,list:`リスト表示`,listNote:`リストの行に収めるにはsize="mini"を使います。`,custom:`色とマークの変更`,customNote:`colorでカードの色を指定し、標準のマークの代わりに独自のアイコンや画像をmarksに渡せます。`,errors:`エラー表示`,numberError:`カード番号を確認してください`,expiryError:`このカードは有効期限が切れています`,holder:`YUI SATO`,work:`法人カード`,private:`個人カード`,expires:`2029年8月まで`,ended:`2026年3月で期限切れ`,expiredBadge:`期限切れ`,pay:`¥4,800を支払う`,advice:`必要な情報だけを見せる`,adviceDo:`登録済みのカードは下4桁だけを表示します。`,adviceDont:`登録後にカード番号の全桁を再表示しないようにします。`,accepted:`対応ブランド`,acceptedNote:`カード番号から判別されるまで、acceptedに渡したブランドのマークが並びます。空配列を渡すと非表示になります。`},zh:{form:`填卡表单`,formNote:`PaymentCardForm 会随输入实时同步卡面，仅用于原型演示；正式环境请接入支付服务商的托管输入框。`,hosted:`配合托管输入框`,hostedNote:`托管输入框不会暴露卡号，将它返回的卡组织和当前聚焦字段传给 network 和 focus 即可。`,networks:`卡组织`,networksNote:`组件根据卡号识别卡组织，自动切换标识、卡面色调、号段分隔与安全码位数。`,code:`安全码`,codeNote:`传入 focus="code" 时卡面翻转至背面；运通卡的安全码印在正面。`,saved:`已保存的卡`,savedNote:`传入 last4 只展示卡号后四位。`,selected:`已选中`,expired:`已过期`,sizes:`尺寸`,list:`列表项`,listNote:`size="mini" 适合嵌入列表行内。`,custom:`自定义颜色与标识`,customNote:`color 设置卡面底色，marks 可用自定义图案替换默认标识。`,errors:`校验错误`,numberError:`请核对卡号`,expiryError:`该卡已过期`,holder:`ZHOU LIN`,work:`公司卡`,private:`个人卡`,expires:`有效期至 08/29`,ended:`已于 03/26 过期`,expiredBadge:`已过期`,pay:`支付 ¥128.00`,advice:`只展示必要信息`,adviceDo:`已保存的银行卡只显示后四位。`,adviceDont:`不要再次展示完整卡号。`,accepted:`支持的卡组织`,acceptedNote:`识别出卡组织前，卡面会并排显示 accepted 中的标识；传入空数组则不显示。`},en:{form:`Card form`,formNote:`PaymentCardForm mirrors each field as it is typed. Use it for prototypes, and switch to your payment provider’s hosted fields in production.`,hosted:`With hosted fields`,hostedNote:`Hosted fields keep the card number private. Pass the detected network and active field via network and focus.`,networks:`Networks`,networksNote:`The network is detected from the number and sets the card’s mark, tone, digit grouping, and code length.`,code:`Security code`,codeNote:`focus="code" flips the card over, except on Amex where the code stays on the front.`,saved:`Saved card`,savedNote:`Pass last4 to show only the last four digits.`,selected:`Selected`,expired:`Expired`,sizes:`Sizes`,list:`In a list`,listNote:`size="mini" fits inside a list row.`,custom:`Custom color and mark`,customNote:`color sets the card color, and marks accepts custom artwork in place of the built-in marks.`,errors:`Errors`,numberError:`Check the card number`,expiryError:`This card has expired`,holder:`Emma Clark`,work:`Work card`,private:`Personal card`,expires:`Expires 08/29`,ended:`Expired 03/26`,expiredBadge:`Expired`,pay:`Pay £48.00`,advice:`Show only what is needed`,adviceDo:`Show only the last four digits of a saved card.`,adviceDont:`Never show the full card number again.`,accepted:`Accepted networks`,acceptedNote:`accepted sets which network marks appear before the card number is recognized. Pass an empty list to hide them.`}},`payment-card.texts`);function E(){let e=i(T),[t,n]=(0,S.useState)(x);return(0,C.jsxs)(v,{onFormSubmit:()=>new Promise(e=>setTimeout(e,1200)),style:{width:720},children:[(0,C.jsx)(b,{value:t,onValueChange:n}),(0,C.jsx)(_,{children:(0,C.jsx)(g,{children:e.pay})})]})}function D(){let e=i(T);return(0,C.jsx)(y,{number:`••••••••••••••••`,network:`mastercard`,name:e.holder,focus:`expiry`,style:{width:340}})}function O(){let e=i(T);return(0,C.jsxs)(`div`,{style:{display:`flex`,flexWrap:`wrap`,justifyContent:`center`,gap:`var(--space-12)`},children:[(0,C.jsx)(y,{number:`4242424242424242`,name:e.holder,expiry:`0829`,style:{width:272}}),(0,C.jsx)(y,{number:`5555555555554444`,name:e.holder,expiry:`0829`,style:{width:272}}),(0,C.jsx)(y,{number:`3566002020360505`,name:e.holder,expiry:`0829`,style:{width:272}}),(0,C.jsx)(y,{number:`6205500000000000004`,name:e.holder,expiry:`0829`,style:{width:272}}),(0,C.jsx)(y,{number:`378282246310005`,name:e.holder,expiry:`0829`,style:{width:272}}),(0,C.jsx)(y,{number:`30569309025904`,name:e.holder,expiry:`0829`,style:{width:272}}),(0,C.jsx)(y,{number:`6011111111111117`,name:e.holder,expiry:`0829`,style:{width:272}})]})}function k(){return(0,C.jsx)(y,{number:`••••`,accepted:[`visa`,`mastercard`,`amex`,`diners`,`discover`],style:{width:340}})}function A(){let e=i(T);return(0,C.jsxs)(m,{by:`network`,wide:!0,children:[(0,C.jsx)(y,{network:`visa`,number:`4242424242424242`,name:e.holder,expiry:`0829`,code:`123`,focus:`code`,style:{width:272}}),(0,C.jsx)(y,{network:`amex`,number:`378282246310005`,name:e.holder,expiry:`0829`,code:`1234`,focus:`code`,style:{width:272}})]})}function j(){let e=i(T);return(0,C.jsx)(y,{network:`jcb`,last4:`0505`,name:e.holder,expiry:`0829`,style:{width:300}})}function M(){let e=i(T);return(0,C.jsx)(y,{network:`visa`,last4:`4242`,name:e.holder,expiry:`0829`,selected:!0,style:{width:300}})}function N(){let e=i(T);return(0,C.jsx)(y,{network:`mastercard`,last4:`4444`,name:e.holder,expiry:`0326`,expired:!0,style:{width:300}})}function P(){let e=i(T);return(0,C.jsxs)(m,{by:`size`,children:[(0,C.jsx)(y,{size:`regular`,network:`visa`,last4:`4242`,name:e.holder,expiry:`0829`,style:{width:300}}),(0,C.jsx)(y,{size:`mini`,network:`visa`,last4:`4242`})]})}function F(){let e=i(T);return(0,C.jsxs)(d,{style:{width:380},children:[(0,C.jsx)(u,{children:(0,C.jsxs)(c,{render:(0,C.jsx)(`div`,{}),children:[(0,C.jsx)(y,{size:`mini`,network:`visa`,last4:`4242`,selected:!0}),(0,C.jsx)(f,{title:e.work,description:e.expires})]})}),(0,C.jsx)(u,{children:(0,C.jsxs)(c,{render:(0,C.jsx)(`div`,{}),children:[(0,C.jsx)(y,{size:`mini`,network:`mastercard`,last4:`4444`,expired:!0}),(0,C.jsx)(f,{title:e.private,description:e.ended}),(0,C.jsx)(t,{tone:`danger`,children:e.expiredBadge})]})})]})}function I(){let e=i(T),t=(0,C.jsxs)(`svg`,{viewBox:`0 0 40 24`,fill:`currentColor`,"aria-hidden":!0,children:[(0,C.jsx)(`path`,{d:`M12 2a10 10 0 0 0 0 20c6 0 8-4 8-10S18 2 12 2Z`}),(0,C.jsx)(`path`,{d:`M28 2c-6 0-8 4-8 10s2 10 8 10a10 10 0 0 0 0-20Z`,opacity:`0.5`})]});return(0,C.jsx)(y,{network:`visa`,last4:`4242`,name:e.holder,expiry:`0829`,color:`var(--color-accent-fill)`,marks:{visa:t},style:{width:300}})}function L(){let e=i(T),[t,n]=(0,S.useState)({number:`4242424242424243`,name:e.holder,expiry:`0326`,code:`123`});return(0,C.jsx)(b,{value:t,onValueChange:n,errors:{number:e.numberError,expiry:e.expiryError},style:{width:720}})}function R(){let e=i(T);return(0,C.jsxs)(s,{showsMarks:!0,children:[(0,C.jsx)(h,{id:`card-form`,code:{ja:`import { useState } from "react";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";

export function CardForm() {
  const [card, setCard] = useState(emptyCard);
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <Form onFormSubmit={pay} style={{ width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FormActions>
        <FormSubmit>¥4,800を支払う</FormSubmit>
      </FormActions>
    </Form>
  );
}`,zh:`import { useState } from "react";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";

export function CardForm() {
  const [card, setCard] = useState(emptyCard);
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <Form onFormSubmit={pay} style={{ width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FormActions>
        <FormSubmit>支付 ¥128.00</FormSubmit>
      </FormActions>
    </Form>
  );
}`,en:`import { useState } from "react";
import { Form, FormActions, FormSubmit } from "./ui/form";
import { emptyCard, PaymentCardForm } from "./ui/payment-card-fields";

export function CardForm() {
  const [card, setCard] = useState(emptyCard);
  const pay = () => new Promise<void>((done) => setTimeout(done, 1200));
  return (
    <Form onFormSubmit={pay} style={{ width: 720 }}>
      <PaymentCardForm value={card} onValueChange={setCard} />
      <FormActions>
        <FormSubmit>Pay £48.00</FormSubmit>
      </FormActions>
    </Form>
  );
}`,key:`payment-card.code.card-form`},needs:{parts:[`form`,`payment-card-fields`],packages:[]},title:e.form,note:e.formNote,of:E}),(0,C.jsx)(h,{id:`hosted-fields`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function HostedFields() {
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name="YUI SATO"
      focus="expiry"
      style={{ width: 340 }}
    />
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function HostedFields() {
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name="ZHOU LIN"
      focus="expiry"
      style={{ width: 340 }}
    />
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function HostedFields() {
  return (
    <PaymentCard
      number="••••••••••••••••"
      network="mastercard"
      name="Emma Clark"
      focus="expiry"
      style={{ width: 340 }}
    />
  );
}`,key:`payment-card.code.hosted-fields`},needs:{parts:[],packages:[]},title:e.hosted,note:e.hostedNote,of:D}),(0,C.jsx)(h,{id:`networks`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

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
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 272 }}
      />
    </div>
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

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
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 272 }}
      />
    </div>
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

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
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="5555555555554444"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="3566002020360505"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6205500000000000004"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="378282246310005"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="30569309025904"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
      <PaymentCard
        number="6011111111111117"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 272 }}
      />
    </div>
  );
}`,key:`payment-card.code.networks`},needs:{parts:[],packages:[]},title:e.networks,note:e.networksNote,of:O}),(0,C.jsx)(h,{id:`accepted-networks`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function AcceptedNetworks() {
  return (
    <PaymentCard
      number="••••"
      accepted={["visa", "mastercard", "amex", "diners", "discover"]}
      style={{ width: 340 }}
    />
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function AcceptedNetworks() {
  return (
    <PaymentCard
      number="••••"
      accepted={["visa", "mastercard", "amex", "diners", "discover"]}
      style={{ width: 340 }}
    />
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function AcceptedNetworks() {
  return (
    <PaymentCard
      number="••••"
      accepted={["visa", "mastercard", "amex", "diners", "discover"]}
      style={{ width: 340 }}
    />
  );
}`,key:`payment-card.code.accepted-networks`},needs:{parts:[],packages:[]},title:e.accepted,note:e.acceptedNote,of:k}),(0,C.jsx)(h,{id:`security-code`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function SecurityCode() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        network="visa"
        number="4242424242424242"
        name="YUI SATO"
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name="YUI SATO"
        expiry="0829"
        code="1234"
        focus="code"
        style={{ width: 272 }}
      />
    </div>
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function SecurityCode() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        network="visa"
        number="4242424242424242"
        name="ZHOU LIN"
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name="ZHOU LIN"
        expiry="0829"
        code="1234"
        focus="code"
        style={{ width: 272 }}
      />
    </div>
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function SecurityCode() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        network="visa"
        number="4242424242424242"
        name="Emma Clark"
        expiry="0829"
        code="123"
        focus="code"
        style={{ width: 272 }}
      />
      <PaymentCard
        network="amex"
        number="378282246310005"
        name="Emma Clark"
        expiry="0829"
        code="1234"
        focus="code"
        style={{ width: 272 }}
      />
    </div>
  );
}`,key:`payment-card.code.security-code`},needs:{parts:[],packages:[]},title:e.code,note:e.codeNote,of:A}),(0,C.jsx)(h,{id:`saved`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function Saved() {
  return (
    <PaymentCard
      network="jcb"
      last4="0505"
      name="YUI SATO"
      expiry="0829"
      style={{ width: 300 }}
    />
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function Saved() {
  return (
    <PaymentCard
      network="jcb"
      last4="0505"
      name="ZHOU LIN"
      expiry="0829"
      style={{ width: 300 }}
    />
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function Saved() {
  return (
    <PaymentCard
      network="jcb"
      last4="0505"
      name="Emma Clark"
      expiry="0829"
      style={{ width: 300 }}
    />
  );
}`,key:`payment-card.code.saved`},needs:{parts:[],packages:[]},title:e.saved,note:e.savedNote,of:j}),(0,C.jsx)(h,{id:`selected`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function Selected() {
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="YUI SATO"
      expiry="0829"
      selected
      style={{ width: 300 }}
    />
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function Selected() {
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="ZHOU LIN"
      expiry="0829"
      selected
      style={{ width: 300 }}
    />
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function Selected() {
  return (
    <PaymentCard
      network="visa"
      last4="4242"
      name="Emma Clark"
      expiry="0829"
      selected
      style={{ width: 300 }}
    />
  );
}`,key:`payment-card.code.selected`},needs:{parts:[],packages:[]},title:e.selected,of:M}),(0,C.jsx)(h,{id:`expired-card`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function ExpiredCard() {
  return (
    <PaymentCard
      network="mastercard"
      last4="4444"
      name="YUI SATO"
      expiry="0326"
      expired
      style={{ width: 300 }}
    />
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function ExpiredCard() {
  return (
    <PaymentCard
      network="mastercard"
      last4="4444"
      name="ZHOU LIN"
      expiry="0326"
      expired
      style={{ width: 300 }}
    />
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function ExpiredCard() {
  return (
    <PaymentCard
      network="mastercard"
      last4="4444"
      name="Emma Clark"
      expiry="0326"
      expired
      style={{ width: 300 }}
    />
  );
}`,key:`payment-card.code.expired-card`},needs:{parts:[],packages:[]},title:e.expired,of:N}),(0,C.jsx)(h,{id:`sizes`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        size="regular"
        network="visa"
        last4="4242"
        name="YUI SATO"
        expiry="0829"
        style={{ width: 300 }}
      />
      <PaymentCard size="mini" network="visa" last4="4242" />
    </div>
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        size="regular"
        network="visa"
        last4="4242"
        name="ZHOU LIN"
        expiry="0829"
        style={{ width: 300 }}
      />
      <PaymentCard size="mini" network="visa" last4="4242" />
    </div>
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <PaymentCard
        size="regular"
        network="visa"
        last4="4242"
        name="Emma Clark"
        expiry="0829"
        style={{ width: 300 }}
      />
      <PaymentCard size="mini" network="visa" last4="4242" />
    </div>
  );
}`,key:`payment-card.code.sizes`},needs:{parts:[],packages:[]},title:e.sizes,of:P}),(0,C.jsx)(h,{id:`in-list`,code:{ja:`import { Badge } from "./ui/badge";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { PaymentCard } from "./ui/payment-card";

export function InList() {
  return (
    <List style={{ width: 380 }}>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="visa" last4="4242" selected />
          <ListText title="法人カード" description="2029年8月まで" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title="個人カード" description="2026年3月で期限切れ" />
          <Badge tone="danger">期限切れ</Badge>
        </ListRow>
      </ListItem>
    </List>
  );
}`,zh:`import { Badge } from "./ui/badge";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { PaymentCard } from "./ui/payment-card";

export function InList() {
  return (
    <List style={{ width: 380 }}>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="visa" last4="4242" selected />
          <ListText title="公司卡" description="有效期至 08/29" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title="个人卡" description="已于 03/26 过期" />
          <Badge tone="danger">已过期</Badge>
        </ListRow>
      </ListItem>
    </List>
  );
}`,en:`import { Badge } from "./ui/badge";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { PaymentCard } from "./ui/payment-card";

export function InList() {
  return (
    <List style={{ width: 380 }}>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="visa" last4="4242" selected />
          <ListText title="Work card" description="Expires 08/29" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow render={<div />}>
          <PaymentCard size="mini" network="mastercard" last4="4444" expired />
          <ListText title="Personal card" description="Expired 03/26" />
          <Badge tone="danger">Expired</Badge>
        </ListRow>
      </ListItem>
    </List>
  );
}`,key:`payment-card.code.in-list`},needs:{parts:[`badge`,`list`],packages:[]},title:e.list,note:e.listNote,ground:`desk`,of:F}),(0,C.jsx)(h,{id:`custom-look`,code:{ja:`import { PaymentCard } from "./ui/payment-card";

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
      name="YUI SATO"
      expiry="0829"
      color="var(--color-accent-fill)"
      marks={{ visa: mark }}
      style={{ width: 300 }}
    />
  );
}`,zh:`import { PaymentCard } from "./ui/payment-card";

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
      name="ZHOU LIN"
      expiry="0829"
      color="var(--color-accent-fill)"
      marks={{ visa: mark }}
      style={{ width: 300 }}
    />
  );
}`,en:`import { PaymentCard } from "./ui/payment-card";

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
      name="Emma Clark"
      expiry="0829"
      color="var(--color-accent-fill)"
      marks={{ visa: mark }}
      style={{ width: 300 }}
    />
  );
}`,key:`payment-card.code.custom-look`},needs:{parts:[],packages:[]},title:e.custom,note:e.customNote,of:I}),(0,C.jsx)(h,{id:`with-errors`,code:{ja:`import { useState } from "react";
import { PaymentCardForm } from "./ui/payment-card-fields";

export function WithErrors() {
  const [card, setCard] = useState({
    number: "4242424242424243",
    name: "YUI SATO",
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{
        number: "カード番号を確認してください",
        expiry: "このカードは有効期限が切れています",
      }}
      style={{ width: 720 }}
    />
  );
}`,zh:`import { useState } from "react";
import { PaymentCardForm } from "./ui/payment-card-fields";

export function WithErrors() {
  const [card, setCard] = useState({
    number: "4242424242424243",
    name: "ZHOU LIN",
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{ number: "请核对卡号", expiry: "该卡已过期" }}
      style={{ width: 720 }}
    />
  );
}`,en:`import { useState } from "react";
import { PaymentCardForm } from "./ui/payment-card-fields";

export function WithErrors() {
  const [card, setCard] = useState({
    number: "4242424242424243",
    name: "Emma Clark",
    expiry: "0326",
    code: "123",
  });
  return (
    <PaymentCardForm
      value={card}
      onValueChange={setCard}
      errors={{
        number: "Check the card number",
        expiry: "This card has expired",
      }}
      style={{ width: 720 }}
    />
  );
}`,key:`payment-card.code.with-errors`},needs:{parts:[`payment-card-fields`],packages:[]},title:e.errors,of:L}),(0,C.jsxs)(p,{title:e.advice,children:[(0,C.jsx)(r,{note:e.adviceDo,children:(0,C.jsx)(y,{network:`visa`,last4:`4242`,name:e.holder,expiry:`0829`,tilt:!1})}),(0,C.jsx)(n,{note:e.adviceDont,children:(0,C.jsx)(y,{number:`4242424242424242`,name:e.holder,expiry:`0829`,tilt:!1})})]})]})}export{R as default,w as meta,T as texts};