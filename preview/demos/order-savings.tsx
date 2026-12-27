import { useState } from "react";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { formatMoney } from "../../registry/ui/money-format";
import { OrderCode } from "../../registry/ui/order-code";
import {
  OrderSaving,
  OrderSavings,
  PointsAmount,
} from "../../registry/ui/order-savings";
import { mostPoints, takeOff } from "../../registry/ui/order-sums";
import { GiftCardIcon, MemberCardIcon } from "../../registry/ui/payment-icons";
import {
  PaymentMethod,
  PaymentMethodList,
} from "../../registry/ui/payment-method";
import {
  ApplePayMark,
  GooglePayMark,
  PayPalMark,
} from "../../registry/ui/payment-marks";
import {
  AlipayMark,
  ECnyMark,
  WeChatPayMark,
} from "../../registry/ui/payment-marks-china";
import { PayPayMark } from "../../registry/ui/payment-marks-japan";
import type { RedeemState } from "../../registry/ui/redeem-code";
import { useUiLocale } from "../../registry/ui/ui-text";
import {
  Advice,
  DemoDo,
  DemoDont,
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "会計時のポイントとギフトカード",
    zh: "积分与礼品卡抵扣",
    en: "Checkout savings",
  },
  group: "display",
  order: 16,
};

export const texts = defineTexts({
  ja: {
    checkout: "会計画面での利用",
    checkoutNote:
      "上から順に差し引かれます。各行の割引額と残額の計算にはtakeOffを使います。",
    part: "ポイントを一部だけ使う",
    partNote: "一度に使える最小単位はstepで指定します。",
    inFull: "ギフトカードで全額支払う",
    advice: "差し引く金額を行ごとに示す",
    adviceDo: "それぞれの割引額と、差し引いた後の残額を行ごとに表示します。",
    adviceDont:
      "合計金額だけが変わっても、何がいくら引かれたのかわかりません。",
    payment: "お支払い",
    codeName: "クーポンコード",
    pointsName: "ヤオトモポイント",
    pointsNote: "残高1,240ポイント",
    giftName: "ギフトカード",
    giftNote: "残高¥3,000",
    pay: "{amount}を支払う",
    code: "WINTER500",
    country: "JP",
    method: "card",
    currency: "JPY",
    total: 4800,
    coupon: 500,
    points: 1240,
    pointWorth: 1,
    pointStep: 10,
    somePoints: 500,
    gift: 3000,
  },
  zh: {
    checkout: "订单结算",
    checkoutNote:
      "各项抵扣按从上到下的顺序依次计算，takeOff 会算出每项的抵扣额和剩余待付金额。",
    part: "使用部分积分",
    partNote: "step 用于设置单次可使用的最小积分单位。",
    inFull: "礼品卡全额抵扣",
    advice: "列出每笔抵扣",
    adviceDo: "每一行都写明抵扣金额以及抵扣后还需支付多少。",
    adviceDont: "总价变了，却看不出每一项抵了多少。",
    payment: "付款",
    codeName: "兑换码",
    pointsName: "民丰超市积分",
    pointsNote: "可用 2,300 分",
    giftName: "礼品卡",
    giftNote: "余额 ¥60.00",
    pay: "支付 {amount}",
    code: "MJ15K7P2",
    country: "CN",
    method: "wechat-pay",
    currency: "CNY",
    total: 128,
    coupon: 15,
    points: 2300,
    pointWorth: 0.01,
    pointStep: 100,
    somePoints: 1000,
    gift: 60,
  },
  en: {
    checkout: "Checkout",
    checkoutNote:
      "Savings apply from top to bottom. takeOff calculates each deduction and what remains.",
    part: "Redeeming partial points",
    partNote:
      "step sets the smallest increment of points that can be used at once.",
    inFull: "Covered by a gift card",
    advice: "Show every deduction",
    adviceDo: "Each row shows how much it takes off and what is left to pay.",
    adviceDont: "The total drops, but nobody can see why.",
    payment: "Payment",
    codeName: "Promo code",
    pointsName: "Mabry's Points",
    pointsNote: "Balance 1,240",
    giftName: "Gift card",
    giftNote: "Balance $30.00",
    pay: "Pay {amount}",
    code: "WINTER8",
    country: "US",
    method: "card",
    currency: "USD",
    total: 64,
    coupon: 8,
    points: 1240,
    pointWorth: 0.01,
    pointStep: 20,
    somePoints: 500,
    gift: 30,
  },
});

function Checkout() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const country: string = t.country;
  const [code, setCode] = useState(t.code);
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(t.points);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState(t.method);
  const { state, run } = useFeedback();
  const rule = { balance: t.points, worth: t.pointWorth, step: t.pointStep };
  const coupon = codeState === "done" ? t.coupon : 0;
  const used = Math.min(points, mostPoints(t.total - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(t.total, [
    coupon,
    usesPoints ? used * t.pointWorth : 0,
    usesGift ? t.gift : 0,
  ]);
  const left = byGift?.left ?? t.total;
  const money = { currency: t.currency, locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>{t.payment}</CardTitle>
      </CardHeader>
      <OrderSavings total={t.total} left={left} currency={t.currency}>
        <OrderCode
          name={t.codeName}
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
              () => setCodeState(read === t.code ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name={t.pointsName}
          note={t.pointsNote}
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? t.total}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name={t.giftName}
          note={t.giftNote}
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
        {t.pay.replace("{amount}", formatMoney(left, money))}
      </FeedbackButton>
    </Card>
  );
}

function PartOfThePoints() {
  const t = useTexts(texts);
  const [isUsed, setIsUsed] = useState(true);
  const [points, setPoints] = useState(t.somePoints);
  const [saving] = takeOff(t.total, [isUsed ? points * t.pointWorth : 0]);
  const left = saving?.left ?? t.total;
  return (
    <OrderSavings
      total={t.total}
      left={left}
      currency={t.currency}
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name={t.pointsName}
        note={t.pointsNote}
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={t.points}
          worth={t.pointWorth}
          step={t.pointStep}
          value={points}
          onValueChange={setPoints}
          left={t.total}
        />
      </OrderSaving>
    </OrderSavings>
  );
}

function PaidInFull() {
  const t = useTexts(texts);
  const [isUsed, setIsUsed] = useState(true);
  const [saving] = takeOff(t.gift / 2, [isUsed ? t.gift : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={t.gift / 2}
      left={left}
      currency={t.currency}
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name={t.giftName}
        note={t.giftNote}
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}

export default function OrderSavingsDemo() {
  const t = useTexts(texts);
  const [gift, setGift] = useState(true);
  const [saving] = takeOff(t.total, [gift ? t.gift : 0]);
  return (
    <Examples showsMarks>
      <Example
        title={t.checkout}
        note={t.checkoutNote}
        ground="desk"
        of={Checkout}
      />
      <Example title={t.part} note={t.partNote} of={PartOfThePoints} />
      <Example title={t.inFull} of={PaidInFull} />
      <Advice title={t.advice}>
        <DemoDo note={t.adviceDo}>
          <OrderSavings
            total={t.total}
            left={saving?.left ?? 0}
            currency={t.currency}
          >
            <OrderSaving
              mark={<Icon icon={GiftCardIcon} size={20} />}
              name={t.giftName}
              note={t.giftNote}
              off={saving?.off ?? 0}
              left={saving?.left ?? 0}
              used={gift}
              onUsedChange={setGift}
            />
          </OrderSavings>
        </DemoDo>
        <DemoDont note={t.adviceDont}>
          <OrderSavings
            total={t.total}
            left={saving?.left ?? 0}
            currency={t.currency}
          >
            <OrderSaving
              mark={<Icon icon={GiftCardIcon} size={20} />}
              name={t.giftName}
              off={0}
              left={0}
              used={gift}
              onUsedChange={setGift}
            />
          </OrderSavings>
        </DemoDont>
      </Advice>
    </Examples>
  );
}
