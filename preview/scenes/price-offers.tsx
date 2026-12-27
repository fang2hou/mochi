import { PriceOffers } from "../../registry/ui/price-offers";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./price-offers.css";

interface Amounts {
  readonly near: number;
  readonly far: number;
}

interface OfferTexts {
  readonly label: string;
  readonly near: string;
  readonly far: string;
  readonly shipping: string;
  readonly prices: Amounts;
  readonly shippings: Amounts;
  readonly write: (amount: number) => string;
}

export const texts = defineTexts<OfferTexts>({
  ja: {
    label: "2店舗の価格",
    near: "豆屋コバコ",
    far: "暮らしマート",
    shipping: "送料",
    prices: { near: 6400, far: 5900 },
    shippings: { near: 0, far: 800 },
    write: (amount) => `¥${amount.toLocaleString("ja-JP")}`,
  },
  zh: {
    label: "两家店铺",
    near: "街角豆仓",
    far: "集物市集",
    shipping: "运费",
    prices: { near: 268, far: 249 },
    shippings: { near: 0, far: 25 },
    write: (amount) => `¥${amount}`,
  },
  en: {
    label: "Two stores",
    near: "Corner & Bean",
    far: "Kettle Market",
    shipping: "Shipping",
    prices: { near: 48, far: 44 },
    shippings: { near: 0, far: 9 },
    write: (amount) => `$${amount}`,
  },
});

export default function PriceOffersScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="price-offers" beat={beat} ground="sunken">
      <PriceOffers
        label={t.label}
        format={t.write}
        value={beat === 1 ? "far" : "near"}
        offers={[
          {
            value: "near",
            shop: t.near,
            price: t.prices.near,
            parts: [{ label: t.shipping, amount: t.shippings.near }],
          },
          {
            value: "far",
            shop: t.far,
            price: t.prices.far,
            parts: [{ label: t.shipping, amount: t.shippings.far }],
          },
        ]}
      />
    </Scene>
  );
}
