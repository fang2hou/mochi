var e={texts:{checkout:`주문 결제`,checkoutNote:`차감 항목은 위에서 아래 순서로 적용됩니다. 각 항목에서 빠지는 금액과 남은 결제 금액은 takeOff로 계산합니다.`,part:`포인트 일부 사용`,partNote:`한 번에 사용할 수 있는 최소 포인트 단위는 step으로 정합니다.`,inFull:`기프트카드로 전액 결제`,advice:`차감 내역을 항목별로 보여 주기`,adviceDo:`각 항목에서 얼마가 빠지고 얼마가 남는지 줄마다 보여 줍니다.`,adviceDont:`결제 금액만 바뀌면 왜 그 금액이 되었는지 알기 어렵습니다.`,payment:`결제`,codeName:`프로모션 코드`,pointsName:`태성포인트`,pointsNote:`보유 3,200P`,giftName:`기프트카드`,giftNote:`잔액 ₩20,000`,pay:`{amount} 결제`,code:`WINTER3000`,country:`KR`,method:`card`,currency:`KRW`,total:38e3,coupon:3e3,points:3200,pointWorth:1,pointStep:100,somePoints:1e3,gift:2e4},code:{checkout:`import { useState } from "react";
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
  const country: string = "KR";
  const [code, setCode] = useState("WINTER3000");
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(3200);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState("card");
  const { state, run } = useFeedback();
  const rule = { balance: 3200, worth: 1, step: 100 };
  const coupon = codeState === "done" ? 3000 : 0;
  const used = Math.min(points, mostPoints(38000 - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(38000, [
    coupon,
    usesPoints ? used * 1 : 0,
    usesGift ? 20000 : 0,
  ]);
  const left = byGift?.left ?? 38000;
  const money = { currency: "KRW", locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>결제</CardTitle>
      </CardHeader>
      <OrderSavings total={38000} left={left} currency="KRW">
        <OrderCode
          name="프로모션 코드"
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
              () => setCodeState(read === "WINTER3000" ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name="태성포인트"
          note="보유 3,200P"
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? 38000}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name="기프트카드"
          note="잔액 ₩20,000"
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
        {"{amount} 결제".replace("{amount}", formatMoney(left, money))}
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
  const [points, setPoints] = useState(1000);
  const [saving] = takeOff(38000, [isUsed ? points * 1 : 0]);
  const left = saving?.left ?? 38000;
  return (
    <OrderSavings
      total={38000}
      left={left}
      currency="KRW"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name="태성포인트"
        note="보유 3,200P"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={3200}
          worth={1}
          step={100}
          value={points}
          onValueChange={setPoints}
          left={38000}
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
  const [saving] = takeOff(20000 / 2, [isUsed ? 20000 : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={20000 / 2}
      left={left}
      currency="KRW"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name="기프트카드"
        note="잔액 ₩20,000"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}`}};export{e as default};