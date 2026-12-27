import { OrderSummary } from "../../registry/ui/order-summary";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./order-summary.css";

export const texts = defineTexts({
  ja: {
    lamp: "デスクライト",
    note: "セージ",
    price: "¥5,800",
    shipping: "送料",
    shippingPrice: "¥300",
    free: "無料",
    sum: "¥6,100",
    freeSum: "¥5,800",
  },
  zh: {
    lamp: "台灯",
    note: "鼠尾草绿",
    price: "¥259",
    shipping: "运费",
    shippingPrice: "¥8",
    free: "免费",
    sum: "¥267",
    freeSum: "¥259",
  },
  en: {
    lamp: "Desk lamp",
    note: "Sage",
    price: "$42",
    shipping: "Shipping",
    shippingPrice: "$3",
    free: "Free",
    sum: "$45",
    freeSum: "$42",
  },
});

export default function OrderSummaryScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  const isFree = beat === 1;
  return (
    <Scene name="order-summary" beat={beat}>
      <OrderSummary
        items={[{ id: "lamp", name: t.lamp, note: t.note, amount: t.price }]}
        parts={[[t.shipping, isFree ? t.free : t.shippingPrice]]}
        total={isFree ? t.freeSum : t.sum}
      />
    </Scene>
  );
}
