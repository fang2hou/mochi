import{n as e}from"./rolldown-runtime-Dl_DZoUm.js";import{Br as t,Cr as n,Kd as r,T as i,Vl as a,Vr as o,Wr as s,Xi as c,Yi as l,au as u,b as d,mo as f,qr as p,uu as m,w as h,x as g,xr as _,y as v}from"./index-BuHgqjt0.js";import{t as y}from"./money-format-DAfI7ncx.js";import{t as b}from"./id-card-lhPrdl2n.js";import{t as x}from"./ticket-check-Bnj77kYG.js";import{a as S,i as C,n as w,r as T,t as E}from"./order-savings-CQ1Mlqgd.js";import{t as D}from"./payment-icons-BfylRICN.js";import{n as O,t as k}from"./redeem-code-BAC9EeSt.js";import{n as A,t as j}from"./payment-method-DK1b49PQ.js";import{l as M,o as N,r as P}from"./payment-marks-CtseDwEX.js";import{g as F,h as I,m as L,u as R}from"./payment-marks-japan-CW8yqqjR.js";var z=e(r(),1),B=m();function V({name:e,mark:n=(0,B.jsx)(a,{icon:x,size:20}),off:r,left:i,leftLabel:o,onRemove:s,className:c,...l}){let d=(0,z.useRef)(null),f=l.state===`done`,p=(0,z.useRef)(f);return(0,z.useEffect)(()=>{if(p.current===f)return;p.current=f;let e=document.activeElement;(e===null||e===document.body||d.current?.contains(e))&&d.current?.querySelector(f?`.ui-redeem-code__remove`:`.ui-redeem-code__field`)?.focus({preventScroll:!0})},[f]),(0,B.jsx)(E,{ref:d,className:u(`ui-order-code`,c),mark:n,name:(0,B.jsx)(t,{text:f?l.value:e}),off:f?r:0,left:i,...o!==void 0&&{leftLabel:o},open:!f,trailing:f&&(0,B.jsx)(O,{label:l.texts?.remove,onClick:()=>s()}),children:(0,B.jsx)(k,{...l,state:f?`idle`:l.state,showLabel:!1})})}var H={title:{ja:`ポイント・クーポン利用`,zh:`结算优惠与抵扣`,en:`Checkout savings`},group:`shopping`},U=c({ja:{checkout:`会計画面での利用`,checkoutNote:`上から順に差し引かれます。各行の割引額と残額の計算にはtakeOffを使います。`,part:`ポイントを一部だけ使う`,partNote:`一度に使える最小単位はstepで指定します。`,inFull:`ギフトカードで全額支払う`,advice:`差し引く金額を行ごとに示す`,adviceDo:`それぞれの割引額と、差し引いた後の残額を行ごとに表示します。`,adviceDont:`合計金額だけが変わっても、何がいくら引かれたのかわかりません。`,payment:`お支払い`,codeName:`クーポンコード`,pointsName:`ヤオトモポイント`,pointsNote:`残高1,240ポイント`,giftName:`ギフトカード`,giftNote:`残高¥3,000`,pay:`{amount}を支払う`,code:`WINTER500`,country:`JP`,method:`card`,currency:`JPY`,total:4800,coupon:500,points:1240,pointWorth:1,pointStep:10,somePoints:500,gift:3e3},zh:{checkout:`订单结算`,checkoutNote:`各项抵扣按从上到下的顺序依次计算，takeOff 会算出每项的抵扣额和剩余待付金额。`,part:`使用部分积分`,partNote:`step 用于设置单次可使用的最小积分单位。`,inFull:`礼品卡全额抵扣`,advice:`列出每笔抵扣`,adviceDo:`每一行都写明抵扣金额以及抵扣后还需支付多少。`,adviceDont:`总价变了，却看不出每一项抵了多少。`,payment:`付款`,codeName:`优惠码`,pointsName:`民丰超市积分`,pointsNote:`可用 2,300 分`,giftName:`礼品卡`,giftNote:`余额 ¥60.00`,pay:`支付 {amount}`,code:`MJ15K7P2`,country:`CN`,method:`wechat-pay`,currency:`CNY`,total:128,coupon:15,points:2300,pointWorth:.01,pointStep:100,somePoints:1e3,gift:60},en:{checkout:`Checkout`,checkoutNote:`Savings apply from top to bottom. takeOff calculates each deduction and what remains.`,part:`Redeeming partial points`,partNote:`step sets the smallest increment of points that can be used at once.`,inFull:`Covered by a gift card`,advice:`Show every deduction`,adviceDo:`Each row shows how much it takes off and what is left to pay.`,adviceDont:`The total drops, but nobody can see why.`,payment:`Payment`,codeName:`Promo code`,pointsName:`Mabry's Points`,pointsNote:`Balance 1,240`,giftName:`Gift card`,giftNote:`Balance $30.00`,pay:`Pay {amount}`,code:`WINTER8`,country:`US`,method:`card`,currency:`USD`,total:64,coupon:8,points:1240,pointWorth:.01,pointStep:20,somePoints:500,gift:30}},`order-savings.texts`);function W(){let e=l(U),t=f(),r=e.country,[i,c]=(0,z.useState)(e.code),[u,d]=(0,z.useState)(`done`),[m,h]=(0,z.useState)(!0),[g,v]=(0,z.useState)(e.points),[x,O]=(0,z.useState)(!0),[k,H]=(0,z.useState)(e.method),{state:W,run:G}=n(),K={balance:e.points,worth:e.pointWorth,step:e.pointStep},q=u===`done`?e.coupon:0,J=Math.min(g,C(e.total-q,K)),[Y,X,Z]=S(e.total,[q,m?J*e.pointWorth:0,x?e.gift:0]),Q=Z?.left??e.total,$={currency:e.currency,locale:t};return(0,B.jsxs)(o,{style:{width:440},children:[(0,B.jsx)(s,{children:(0,B.jsx)(p,{children:e.payment})}),(0,B.jsxs)(w,{total:e.total,left:Q,currency:e.currency,children:[(0,B.jsx)(V,{name:e.codeName,off:Y?.off??0,left:Y?.left??0,value:i,onValueChange:e=>{c(e),d(`idle`)},state:u,onRedeem:t=>{d(`checking`),setTimeout(()=>d(t===e.code?`done`:`missing`),900)},onRemove:()=>d(`idle`)}),(0,B.jsx)(E,{mark:(0,B.jsx)(a,{icon:b,size:20}),name:e.pointsName,note:e.pointsNote,off:X?.off??0,left:X?.left??0,used:m,onUsedChange:h,children:(0,B.jsx)(T,{...K,value:J,onValueChange:v,left:Y?.left??e.total})}),(0,B.jsx)(E,{mark:(0,B.jsx)(a,{icon:D,size:20}),name:e.giftName,note:e.giftNote,off:Z?.off??0,left:Q,used:x,onUsedChange:O})]}),(0,B.jsxs)(A,{value:k,onValueChange:H,shown:2,children:[(0,B.jsx)(j,{value:`card`,kind:`card`}),r===`CN`&&(0,B.jsx)(j,{value:`wechat-pay`,kind:`wechat-pay`,mark:(0,B.jsx)(F,{})}),r===`CN`&&(0,B.jsx)(j,{value:`alipay`,kind:`alipay`,mark:(0,B.jsx)(L,{})}),r===`CN`&&(0,B.jsx)(j,{value:`e-cny`,kind:`e-cny`,mark:(0,B.jsx)(I,{})}),r===`JP`&&(0,B.jsx)(j,{value:`paypay`,kind:`paypay`,mark:(0,B.jsx)(R,{})}),r!==`CN`&&(0,B.jsx)(j,{value:`apple-pay`,kind:`apple-pay`,mark:(0,B.jsx)(P,{})}),r!==`CN`&&(0,B.jsx)(j,{value:`google-pay`,kind:`google-pay`,mark:(0,B.jsx)(N,{})}),(r===`US`||r===`FR`)&&(0,B.jsx)(j,{value:`paypal`,kind:`paypal`,mark:(0,B.jsx)(M,{})})]}),(0,B.jsx)(_,{tone:`primary`,feedback:W,onClick:()=>void G(()=>new Promise(e=>setTimeout(e,1200))),children:e.pay.replace(`{amount}`,y(Q,$))})]})}function G(){let e=l(U),[t,n]=(0,z.useState)(!0),[r,i]=(0,z.useState)(e.somePoints),[o]=S(e.total,[t?r*e.pointWorth:0]),s=o?.left??e.total;return(0,B.jsx)(w,{total:e.total,left:s,currency:e.currency,style:{width:400},children:(0,B.jsx)(E,{mark:(0,B.jsx)(a,{icon:b,size:20}),name:e.pointsName,note:e.pointsNote,off:o?.off??0,left:s,used:t,onUsedChange:n,children:(0,B.jsx)(T,{balance:e.points,worth:e.pointWorth,step:e.pointStep,value:r,onValueChange:i,left:e.total})})})}function K(){let e=l(U),[t,n]=(0,z.useState)(!0),[r]=S(e.gift/2,[t?e.gift:0]),i=r?.left??0;return(0,B.jsx)(w,{total:e.gift/2,left:i,currency:e.currency,style:{width:400},children:(0,B.jsx)(E,{mark:(0,B.jsx)(a,{icon:D,size:20}),name:e.giftName,note:e.giftNote,off:r?.off??0,left:i,used:t,onUsedChange:n})})}function q(){let e=l(U),[t,n]=(0,z.useState)(!0),[r]=S(e.total,[t?e.gift:0]);return(0,B.jsxs)(g,{showsMarks:!0,children:[(0,B.jsx)(d,{id:`checkout`,code:{ja:`import { useState } from "react";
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
  const country: string = "JP";
  const [code, setCode] = useState("WINTER500");
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(1240);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState("card");
  const { state, run } = useFeedback();
  const rule = { balance: 1240, worth: 1, step: 10 };
  const coupon = codeState === "done" ? 500 : 0;
  const used = Math.min(points, mostPoints(4800 - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(4800, [
    coupon,
    usesPoints ? used * 1 : 0,
    usesGift ? 3000 : 0,
  ]);
  const left = byGift?.left ?? 4800;
  const money = { currency: "JPY", locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>お支払い</CardTitle>
      </CardHeader>
      <OrderSavings total={4800} left={left} currency="JPY">
        <OrderCode
          name="クーポンコード"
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
              () => setCodeState(read === "WINTER500" ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name="ヤオトモポイント"
          note="残高1,240ポイント"
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? 4800}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name="ギフトカード"
          note="残高¥3,000"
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
        {"{amount}を支払う".replace("{amount}", formatMoney(left, money))}
      </FeedbackButton>
    </Card>
  );
}`,zh:`import { useState } from "react";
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
  const country: string = "CN";
  const [code, setCode] = useState("MJ15K7P2");
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(2300);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState("wechat-pay");
  const { state, run } = useFeedback();
  const rule = { balance: 2300, worth: 0.01, step: 100 };
  const coupon = codeState === "done" ? 15 : 0;
  const used = Math.min(points, mostPoints(128 - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(128, [
    coupon,
    usesPoints ? used * 0.01 : 0,
    usesGift ? 60 : 0,
  ]);
  const left = byGift?.left ?? 128;
  const money = { currency: "CNY", locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>付款</CardTitle>
      </CardHeader>
      <OrderSavings total={128} left={left} currency="CNY">
        <OrderCode
          name="优惠码"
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
              () => setCodeState(read === "MJ15K7P2" ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name="民丰超市积分"
          note="可用 2,300 分"
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? 128}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name="礼品卡"
          note="余额 ¥60.00"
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
        {"支付 {amount}".replace("{amount}", formatMoney(left, money))}
      </FeedbackButton>
    </Card>
  );
}`,en:`import { useState } from "react";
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
  const country: string = "US";
  const [code, setCode] = useState("WINTER8");
  const [codeState, setCodeState] = useState<RedeemState>("done");
  const [usesPoints, setUsesPoints] = useState(true);
  const [points, setPoints] = useState(1240);
  const [usesGift, setUsesGift] = useState(true);
  const [method, setMethod] = useState("card");
  const { state, run } = useFeedback();
  const rule = { balance: 1240, worth: 0.01, step: 20 };
  const coupon = codeState === "done" ? 8 : 0;
  const used = Math.min(points, mostPoints(64 - coupon, rule));
  const [byCode, byPoints, byGift] = takeOff(64, [
    coupon,
    usesPoints ? used * 0.01 : 0,
    usesGift ? 30 : 0,
  ]);
  const left = byGift?.left ?? 64;
  const money = { currency: "USD", locale };
  return (
    <Card style={{ width: 440 }}>
      <CardHeader>
        <CardTitle>Payment</CardTitle>
      </CardHeader>
      <OrderSavings total={64} left={left} currency="USD">
        <OrderCode
          name="Promo code"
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
              () => setCodeState(read === "WINTER8" ? "done" : "missing"),
              900,
            );
          }}
          onRemove={() => setCodeState("idle")}
        />
        <OrderSaving
          mark={<Icon icon={MemberCardIcon} size={20} />}
          name="Mabry's Points"
          note="Balance 1,240"
          off={byPoints?.off ?? 0}
          left={byPoints?.left ?? 0}
          used={usesPoints}
          onUsedChange={setUsesPoints}
        >
          <PointsAmount
            {...rule}
            value={used}
            onValueChange={setPoints}
            left={byCode?.left ?? 64}
          />
        </OrderSaving>
        <OrderSaving
          mark={<Icon icon={GiftCardIcon} size={20} />}
          name="Gift card"
          note="Balance $30.00"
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
        {"Pay {amount}".replace("{amount}", formatMoney(left, money))}
      </FeedbackButton>
    </Card>
  );
}`,key:`order-savings.code.checkout`},needs:{parts:[`card`,`feedback`,`order-code`,`payment-icons`,`payment-method`,`payment-marks`,`payment-marks-china`,`payment-marks-japan`,`redeem-code`],packages:[]},title:e.checkout,note:e.checkoutNote,ground:`desk`,of:W}),(0,B.jsx)(d,{id:`part-of-the-points`,code:{ja:`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings, PointsAmount } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { MemberCardIcon } from "./ui/payment-icons";

export function PartOfThePoints() {
  const [isUsed, setIsUsed] = useState(true);
  const [points, setPoints] = useState(500);
  const [saving] = takeOff(4800, [isUsed ? points * 1 : 0]);
  const left = saving?.left ?? 4800;
  return (
    <OrderSavings
      total={4800}
      left={left}
      currency="JPY"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name="ヤオトモポイント"
        note="残高1,240ポイント"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={1240}
          worth={1}
          step={10}
          value={points}
          onValueChange={setPoints}
          left={4800}
        />
      </OrderSaving>
    </OrderSavings>
  );
}`,zh:`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings, PointsAmount } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { MemberCardIcon } from "./ui/payment-icons";

export function PartOfThePoints() {
  const [isUsed, setIsUsed] = useState(true);
  const [points, setPoints] = useState(1000);
  const [saving] = takeOff(128, [isUsed ? points * 0.01 : 0]);
  const left = saving?.left ?? 128;
  return (
    <OrderSavings total={128} left={left} currency="CNY" style={{ width: 400 }}>
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name="民丰超市积分"
        note="可用 2,300 分"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={2300}
          worth={0.01}
          step={100}
          value={points}
          onValueChange={setPoints}
          left={128}
        />
      </OrderSaving>
    </OrderSavings>
  );
}`,en:`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings, PointsAmount } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { MemberCardIcon } from "./ui/payment-icons";

export function PartOfThePoints() {
  const [isUsed, setIsUsed] = useState(true);
  const [points, setPoints] = useState(500);
  const [saving] = takeOff(64, [isUsed ? points * 0.01 : 0]);
  const left = saving?.left ?? 64;
  return (
    <OrderSavings total={64} left={left} currency="USD" style={{ width: 400 }}>
      <OrderSaving
        mark={<Icon icon={MemberCardIcon} size={20} />}
        name="Mabry's Points"
        note="Balance 1,240"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      >
        <PointsAmount
          balance={1240}
          worth={0.01}
          step={20}
          value={points}
          onValueChange={setPoints}
          left={64}
        />
      </OrderSaving>
    </OrderSavings>
  );
}`,key:`order-savings.code.part-of-the-points`},needs:{parts:[`payment-icons`],packages:[]},title:e.part,note:e.partNote,of:G}),(0,B.jsx)(d,{id:`paid-in-full`,code:{ja:`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { GiftCardIcon } from "./ui/payment-icons";

export function PaidInFull() {
  const [isUsed, setIsUsed] = useState(true);
  const [saving] = takeOff(3000 / 2, [isUsed ? 3000 : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={3000 / 2}
      left={left}
      currency="JPY"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name="ギフトカード"
        note="残高¥3,000"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}`,zh:`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { GiftCardIcon } from "./ui/payment-icons";

export function PaidInFull() {
  const [isUsed, setIsUsed] = useState(true);
  const [saving] = takeOff(60 / 2, [isUsed ? 60 : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={60 / 2}
      left={left}
      currency="CNY"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name="礼品卡"
        note="余额 ¥60.00"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}`,en:`import { useState } from "react";
import { Icon } from "./ui/icon";
import { OrderSaving, OrderSavings } from "./ui/order-savings";
import { takeOff } from "./ui/order-sums";
import { GiftCardIcon } from "./ui/payment-icons";

export function PaidInFull() {
  const [isUsed, setIsUsed] = useState(true);
  const [saving] = takeOff(30 / 2, [isUsed ? 30 : 0]);
  const left = saving?.left ?? 0;
  return (
    <OrderSavings
      total={30 / 2}
      left={left}
      currency="USD"
      style={{ width: 400 }}
    >
      <OrderSaving
        mark={<Icon icon={GiftCardIcon} size={20} />}
        name="Gift card"
        note="Balance $30.00"
        off={saving?.off ?? 0}
        left={left}
        used={isUsed}
        onUsedChange={setIsUsed}
      />
    </OrderSavings>
  );
}`,key:`order-savings.code.paid-in-full`},needs:{parts:[`payment-icons`],packages:[]},title:e.inFull,of:K}),(0,B.jsxs)(v,{title:e.advice,children:[(0,B.jsx)(h,{note:e.adviceDo,children:(0,B.jsx)(w,{total:e.total,left:r?.left??0,currency:e.currency,children:(0,B.jsx)(E,{mark:(0,B.jsx)(a,{icon:D,size:20}),name:e.giftName,note:e.giftNote,off:r?.off??0,left:r?.left??0,used:t,onUsedChange:n})})}),(0,B.jsx)(i,{note:e.adviceDont,children:(0,B.jsx)(w,{total:e.total,left:r?.left??0,currency:e.currency,children:(0,B.jsx)(E,{mark:(0,B.jsx)(a,{icon:D,size:20}),name:e.giftName,off:0,left:0,used:t,onUsedChange:n})})})]})]})}export{q as default,H as meta,U as texts};