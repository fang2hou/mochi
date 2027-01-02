var e={texts:{checkout:`結帳折抵`,checkoutNote:`折抵項目會由上往下依序計算，takeOff 會算出每項折抵金額與剩餘應付金額。`,part:`部分點數折抵`,partNote:`step 設定每次增減點數的最小單位。`,inFull:`禮物卡全額折抵`,advice:`列出每筆折抵明細`,adviceDo:`每一列都標明折抵金額，以及折抵後還需付多少。`,adviceDont:`總金額變了，卻看不出是哪一項折抵的。`,payment:`付款`,codeName:`優惠代碼`,pointsName:`惠家點數`,pointsNote:`餘額 320 點`,giftName:`禮物卡`,giftNote:`餘額 $500`,pay:`付款 {amount}`,code:`WINTER100`,country:`TW`,method:`card`,currency:`TWD`,total:1280,coupon:100,points:320,pointWorth:1,pointStep:10,somePoints:200,gift:500},code:{checkout:`import { useState } from "react";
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
  const country: string = "TW";
  const [code, setCode] = useState("WINTER100");
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(320);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState("card");
  const { state, run } = useFeedback();
  const rule = { balance: 320, worth: 1, step: 10 };
  const coupon = codeState === "done" ? 100 : 0;
  const used = Math.min(points, mostPoints(1280 - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(1280, [
    coupon,
    usesPoints ? used * 1 : 0,
    usesGift ? 500 : 0,
  ]);
  const left = byGift?.left ?? 1280;
  const money = { currency: "TWD", locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>付款</CardTitle>
      </CardHeader>
      <OrderSavings total={1280} left={left} currency="TWD">
        <OrderCode
          name="優惠代碼"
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
              () => setCodeState(read === "WINTER100" ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name="惠家點數"
          note="餘額 320 點"
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? 1280}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name="禮物卡"
          note="餘額 $500"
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
        {"付款 {amount}".replace("{amount}", formatMoney(left, money))}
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
  const [points, setPoints] = useState(200);
  const [saving] = takeOff(1280, [isUsed ? points * 1 : 0]);
  const left = saving?.left ?? 1280;
  return (
    <OrderSavings
      total={1280}
      left={left}
      currency="TWD"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name="惠家點數"
        note="餘額 320 點"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={320}
          worth={1}
          step={10}
          value={points}
          onValueChange={setPoints}
          left={1280}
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
  const [saving] = takeOff(500 / 2, [isUsed ? 500 : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={500 / 2}
      left={left}
      currency="TWD"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name="禮物卡"
        note="餘額 $500"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}`}};export{e as default};