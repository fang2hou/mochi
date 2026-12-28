import { Price } from "../../registry/ui/price";
import { StepTrack } from "../../registry/ui/step-track";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./checkout.css";

export const texts = defineTexts({
  ja: {
    steps: "購入手続きのステップ",
    basket: "カート",
    delivery: "配送",
    payment: "お支払い",
    beanie: "リブニット帽",
    oneSize: "ワンサイズ",
    currency: "JPY",
    sum: 12400,
  },
  zh: {
    steps: "结算步骤",
    basket: "购物车",
    delivery: "配送",
    payment: "支付",
    beanie: "罗纹针织帽",
    oneSize: "均码",
    currency: "CNY",
    sum: 586,
  },
  en: {
    steps: "Checkout steps",
    basket: "Cart",
    delivery: "Delivery",
    payment: "Payment",
    beanie: "Ribbed beanie",
    oneSize: "One size",
    currency: "USD",
    sum: 110,
  },
});

const goods = [
  [
    "#a9b9a0",
    "M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12-20 10Z",
    "M80 40l20 22 20-22M80 40l-7 14 15 13 12-5M120 40l7 14-15 13-12-5M100 62v102M68 96l3-22M132 96l-3-22",
  ],
  [
    "#d1a24a",
    "M50 116c0-46 20-70 50-70s50 24 50 70v26a8 8 0 0 1-8 8H58a8 8 0 0 1-8-8Z",
    "M50 116h100M68 116v34M84 116v34M100 116v34M116 116v34M132 116v34M80 112c0-28 6-48 20-64M120 112c0-28-6-48-20-64",
  ],
  [
    "#7f8f78",
    "M58 40h30v62l26 22a14 14 0 0 1-18 22l-34-26a12 12 0 0 1-4-10ZM112 40h30v62l20 18a14 14 0 0 1-18 22l-28-24a12 12 0 0 1-4-10Z",
    "M58 54h30M112 54h30M88 102l-14 22M142 102l-14 20",
  ],
] as const;

export default function CheckoutScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 1300);
  return (
    <Scene name="checkout" beat={beat}>
      <div className="pv-till">
        <StepTrack
          label={t.steps}
          current={["basket", "delivery", "payment"][beat]!}
          steps={[
            { id: "basket", label: t.basket },
            { id: "delivery", label: t.delivery },
            { id: "payment", label: t.payment },
          ]}
        />
        <div className="pv-till__goods">
          {goods.map(([color, body, seams]) => (
            <svg key={color} viewBox="0 0 200 200" aria-hidden>
              <path fill={color} d={body} />
              <path className="pv-till__seams" d={seams} />
            </svg>
          ))}
          <Price size="large" amount={t.sum} currency={t.currency} />
        </div>
      </div>
    </Scene>
  );
}
