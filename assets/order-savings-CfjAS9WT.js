var e={texts:{checkout:`Étape de paiement`,checkoutNote:`Les déductions s’appliquent de haut en bas. takeOff calcule la part déduite par chacune et ce qu’il reste à payer.`,part:`Utiliser une partie des points`,partNote:`step fixe le palier minimal de points utilisables en une fois.`,inFull:`Couvert par une carte cadeau`,advice:`Afficher chaque déduction`,adviceDo:`Chaque ligne indique le montant déduit et ce qu’il reste à payer.`,adviceDont:`Le total change sans qu’on voie pourquoi.`,payment:`Paiement`,codeName:`Code promo`,pointsName:`Points Valprix`,pointsNote:`Solde de 640`,giftName:`Carte cadeau`,giftNote:`Solde de 25,00 €`,pay:`Payer {amount}`,code:`HIVER5`,country:`FR`,method:`card`,currency:`EUR`,total:48,coupon:5,points:640,pointWorth:.01,pointStep:20,somePoints:400,gift:25},code:{checkout:`import { useState } from "react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";
import { formatMoney } from "./ui/money-format";
import { OrderCode } from "./ui/order-code";
import { OrderSaving, OrderSavings, PointsAmount } from "./ui/order-savings";
import { mostPoints, takeOff } from "./ui/order-sums";
import { GiftCardIcon, MemberCardIcon } from "./ui/payment-icons";
import { PaymentMethod, PaymentMethodList } from "./ui/payment-method";
import { ApplePayMark, GooglePayMark, PayPalMark } from "./ui/payment-marks";
import { AlipayMark, ECnyMark, WeChatPayMark } from "./ui/payment-marks-china";
import { PayPayMark } from "./ui/payment-marks-japan";
import { type RedeemState } from "./ui/redeem-code";
import { useUiLocale } from "./ui/ui-text";

export function Checkout() {
  const locale = useUiLocale();
  const country: string = "FR";
  const [code, setCode] = useState("HIVER5");
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(640);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState("card");
  const { state, run } = useFeedback();
  const rule = { balance: 640, worth: 0.01, step: 20 };
  const coupon = codeState === "done" ? 5 : 0;
  const used = Math.min(points, mostPoints(48 - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(48, [
    coupon,
    usesPoints ? used * 0.01 : 0,
    usesGift ? 25 : 0,
  ]);
  const left = byGift?.left ?? 48;
  const money = { currency: "EUR", locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>Paiement</CardTitle>
      </CardHeader>
      <OrderSavings total={48} left={left} currency="EUR">
        <OrderCode
          name="Code promo"
          off={byCode?.off ?? 0}
          left={byCode?.left ?? 0}
          value={code}
          onValueChange={(next) => {
            setCode(next);
            setCodeState("idle");
          }}
          state={codeState}
          onRedeem={(read) => {
            setCodeState("checking");
            setTimeout(
              () => setCodeState(read === "HIVER5" ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name="Points Valprix"
          note="Solde de 640"
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? 48}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name="Carte cadeau"
          note="Solde de 25,00 €"
          off={byGift?.off ?? 0}
          left={left}
          used={usesGift}
          onUsedChange={setUsesGift}
        />
      </OrderSavings>
      <PaymentMethodList value={method} onValueChange={setMethod} shown={2}>
        <PaymentMethod value="card" kind="card" />
        {country === "CN" && (
          <PaymentMethod
            value="wechat-pay"
            kind="wechat-pay"
            mark={<WeChatPayMark />}
          />
        )}
        {country === "CN" && (
          <PaymentMethod value="alipay" kind="alipay" mark={<AlipayMark />} />
        )}
        {country === "CN" && (
          <PaymentMethod value="e-cny" kind="e-cny" mark={<ECnyMark />} />
        )}
        {country === "JP" && (
          <PaymentMethod value="paypay" kind="paypay" mark={<PayPayMark />} />
        )}
        {country !== "CN" && (
          <PaymentMethod
            value="apple-pay"
            kind="apple-pay"
            mark={<ApplePayMark />}
          />
        )}
        {country !== "CN" && (
          <PaymentMethod
            value="google-pay"
            kind="google-pay"
            mark={<GooglePayMark />}
          />
        )}
        {(country === "US" || country === "FR") && (
          <PaymentMethod value="paypal" kind="paypal" mark={<PayPalMark />} />
        )}
      </PaymentMethodList>
      <FeedbackButton
        tone="primary"
        feedback={state}
        onClick={() =>
          void run(() => new Promise<void>((done) => setTimeout(done, 1200)))
        }
      >
        {"Payer {amount}".replace("{amount}", formatMoney(left, money))}
      </FeedbackButton>
    </Card>
  );
}`,"part-of-the-points":`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings, PointsAmount } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { MemberCardIcon } from "./ui/payment-icons";

export function PartOfThePoints() {
  const [isUsed, setIsUsed] = useState(true);
  const [points, setPoints] = useState(400);
  const [saving] = takeOff(48, [isUsed ? points * 0.01 : 0]);
  const left = saving?.left ?? 48;
  return (
    <OrderSavings total={48} left={left} currency="EUR" style={{ width: 400 }}>
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name="Points Valprix"
        note="Solde de 640"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={640}
          worth={0.01}
          step={20}
          value={points}
          onValueChange={setPoints}
          left={48}
        />
      </OrderSaving>
    </OrderSavings>
  );
}`,"paid-in-full":`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { GiftCardIcon } from "./ui/payment-icons";

export function PaidInFull() {
  const [isUsed, setIsUsed] = useState(true);
  const [saving] = takeOff(25 / 2, [isUsed ? 25 : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={25 / 2}
      left={left}
      currency="EUR"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name="Carte cadeau"
        note="Solde de 25,00 €"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}`}};export{e as default};