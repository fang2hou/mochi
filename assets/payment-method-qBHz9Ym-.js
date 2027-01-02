var e={texts:{checkout:`Tunnel de paiement`,checkoutNote:`Le moyen choisi se déplie sur place. Les options courantes dans le pays s’affichent en premier.`,basic:`Usage de base`,marks:`Logos de cartes et internationaux`,marksNote:`Les logos s’importent depuis payment-marks et se passent à une ligne via mark. Sans logo, une icône simple s’affiche.`,code:`QR code`,codeNote:`until définit l’expiration du code et onRenew est appelé quand l’utilisateur en demande un nouveau.`,expiredCode:`QR code expiré`,orderNote:`Passez byLocale={false} pour garder l’ordre tel quel.`,disabled:`Désactivé`,total:`Total`,sum:`48,00 €`,pay:`Payer 48,00 €`,savedName:`Visa finissant par 4242`,savedNote:`Expire fin 08/29`,addCard:`Ajouter une nouvelle carte`,scan:`Scannez avec votre téléphone`,scanNote:`Ouvrez l’application et scannez ce code pour payer.`,openApp:`Vous validerez le paiement sur votre appareil.`,bankNote:`Les coordonnées bancaires vous seront envoyées après la commande. Effectuez le virement sous 3 jours.`,phone:`Numéro de téléphone`,phoneSample:`06 39 98 01 23`,phoneNote:`Vous recevrez par SMS un code de paiement à présenter en caisse.`,bankTime:`Comptez 1 à 2 jours ouvrés`,cashTime:`À régler sous 3 jours`,ownName:`Kinako Pay`,ownNote:`Solde de 62,50 €`,unavailable:`Indisponible pour cette commande`,advice:`Garder une liste courte`,adviceDo:`Mettez en avant les moyens habituels et repliez le reste.`,adviceDont:`N’affichez pas tous les moyens de paiement d’un seul coup.`,ownMark:`Logo personnalisé`,ownMarkNote:`Passez n’importe quelle icône ou image via mark pour remplacer le logo habituel.`,markForms:`Symbole ou logo complet`,markTones:`Couleurs de la marque ou monochrome`,listTones:`Couleur des logos dans la liste`,listTonesNote:`Par défaut, les logos passent en couleur au survol et à la sélection. markTone fige le rendu en couleur ou en monochrome.`,inJapan:`Japon`,inJapanNote:`Au-delà de cinq options restantes, elles sont regroupées sous « Autres moyens de paiement ».`,inChina:`Chine`,inUnitedStates:`États-Unis`,lastUsed:`Dernier moyen utilisé en tête`,lastUsedNote:`Passez la value du dernier moyen utilisé à lastUsed.`,marksInJapan:`Logos au Japon`,marksInChina:`Logos en Chine`,marksInUnitedStates:`Logos aux États-Unis`,pointMarks:`Programmes de points au Japon`,withoutBrand:`Icônes génériques`,withoutBrandNote:`Elles s’importent depuis payment-icons.`,store:`Paiement en magasin`,transfer:`Virement bancaire`,onDelivery:`À la livraison`,phoneBill:`Facture mobile`,giftCard:`Carte cadeau`,memberCard:`Carte de fidélité`,redeemCode:`Code prépayé`,title:`Moyen de paiement`},code:{checkout:`import { useState } from "react";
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
      <strong>Scannez avec votre téléphone</strong>
      <span>Ouvrez l’application et scannez ce code pour payer.</span>
    </PaymentCode>
  );
  return (
    <Card style={{ width: 520 }}>
      <CardHeader>
        <CardTitle>Moyen de paiement</CardTitle>
      </CardHeader>
      <PaymentMethodList value={method} onValueChange={setMethod}>
        <PaymentMethod
          value="saved"
          kind="saved"
          mark={<PaymentCard size="mini" network="visa" last4="4242" />}
          name="Visa finissant par 4242"
          note="Expire fin 08/29"
        />
        <PaymentMethod
          value="card"
          kind="card"
          name="Ajouter une nouvelle carte"
        >
          <PaymentCardForm value={card} onValueChange={setCard} />
        </PaymentMethod>
        <PaymentMethod
          value="apple-pay"
          kind="apple-pay"
          mark={<ApplePayMark />}
        >
          Vous validerez le paiement sur votre appareil.
        </PaymentMethod>
        <PaymentMethod
          value="google-pay"
          kind="google-pay"
          mark={<GooglePayMark />}
        >
          Vous validerez le paiement sur votre appareil.
        </PaymentMethod>
        <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />}>
          Vous validerez le paiement sur votre appareil.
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
        <PaymentMethod
          value="bank"
          kind="bank"
          note="Comptez 1 à 2 jours ouvrés"
        >
          Les coordonnées bancaires vous seront envoyées après la commande.
          Effectuez le virement sous 3 jours.
        </PaymentMethod>
        <PaymentMethod value="cash" kind="cash" note="À régler sous 3 jours">
          <Field>
            <FieldLabel>Numéro de téléphone</FieldLabel>
            <Input
              type="tel"
              autoComplete="tel"
              placeholder="06 39 98 01 23"
              style={{ width: 220 }}
            />
            <FieldMessage>
              Vous recevrez par SMS un code de paiement à présenter en caisse.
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
        <span>Total</span>
        <strong style={{ fontSize: "var(--text-title)" }}>48,00 €</strong>
      </div>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() => void run(pay)}
      >
        Payer 48,00 €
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
      <PaymentMethod
        value="bank"
        kind="bank"
        note="Comptez 1 à 2 jours ouvrés"
      />
      <PaymentMethod value="cash" kind="cash" note="À régler sous 3 jours" />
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
      Paiement en magasin
      <Icon icon={BankTransferIcon} size={20} />
      Virement bancaire
      <Icon icon={CashOnDeliveryIcon} size={20} />
      À la livraison
      <Icon icon={PhoneBillIcon} size={20} />
      Facture mobile
      <Icon icon={GiftCardIcon} size={20} />
      Carte cadeau
      <Icon icon={MemberCardIcon} size={20} />
      Carte de fidélité
      <Icon icon={RedeemCodeIcon} size={20} />
      Code prépayé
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
        name="Kinako Pay"
        note="Solde de 62,50 €"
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
      <strong>Scannez avec votre téléphone</strong>
      <span>Ouvrez l’application et scannez ce code pour payer.</span>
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
      <strong>Scannez avec votre téléphone</strong>
      <span>Ouvrez l’application et scannez ce code pour payer.</span>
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
        note="Indisponible pour cette commande"
        disabled
      />
    </PaymentMethodList>
  );
}`}};export{e as default};