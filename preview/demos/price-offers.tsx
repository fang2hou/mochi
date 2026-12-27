import { PriceOffers } from "../../registry/ui/price-offers";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ショップ別価格", zh: "多店比价", en: "Price offers" },
  group: "agents",
  order: 39,
};

interface Amounts {
  readonly lampStore: number;
  readonly market: number;
  readonly home: number;
}

interface PriceOfferTexts {
  readonly total: string;
  readonly totalNote: string;
  readonly notes: string;
  readonly gone: string;
  readonly goneNote: string;
  readonly label: string;
  readonly lampStore: string;
  readonly market: string;
  readonly home: string;
  readonly shipping: string;
  readonly tax: string;
  readonly tomorrow: string;
  readonly friday: string;
  readonly soldOut: string;
  readonly prices: Amounts;
  readonly shippings: Amounts;
  readonly taxes: Amounts;
  readonly write: (amount: number) => string;
}

export const texts = defineTexts<PriceOfferTexts>({
  ja: {
    total: "支払総額の安い順",
    totalNote:
      "本体価格と内訳を渡すと、本体価格ではなく総額が一番安いショップが先頭になります。",
    notes: "お届け日を添える",
    gone: "売り切れのショップ",
    goneNote: "選べない理由をgoneに渡すと、その候補は末尾に回ります。",
    label: "デスクライトのショップ別価格",
    lampStore: "あかり堂",
    market: "暮らしマート",
    home: "ホーム日和",
    shipping: "送料",
    tax: "梱包料",
    tomorrow: "明日お届け",
    friday: "金曜お届け",
    soldOut: "在庫なし",
    prices: { lampStore: 5800, market: 5500, home: 6100 },
    shippings: { lampStore: 300, market: 800, home: 300 },
    taxes: { lampStore: 200, market: 200, home: 200 },
    write: (amount) =>
      amount < 0
        ? `−¥${(-amount).toLocaleString("ja-JP")}`
        : `¥${amount.toLocaleString("ja-JP")}`,
  },
  zh: {
    total: "按到手总价排序",
    totalNote:
      "传入标价和各项附加费用后，组件按实际到手价从低到高排列，而不是只看标价。",
    notes: "带预计送达时间",
    gone: "售罄状态",
    goneNote: "用 gone 说明无法选购的原因，该报价会自动移到末尾。",
    label: "三家店铺的台灯报价",
    lampStore: "光屿灯饰",
    market: "集物市集",
    home: "栖居生活",
    shipping: "运费",
    tax: "礼盒包装",
    tomorrow: "明天送达",
    friday: "周五送达",
    soldOut: "已售罄",
    prices: { lampStore: 259, market: 239, home: 269 },
    shippings: { lampStore: 6, market: 28, home: 6 },
    taxes: { lampStore: 5, market: 8, home: 5 },
    write: (amount) => (amount < 0 ? `−¥${-amount}` : `¥${amount}`),
  },
  en: {
    total: "Sorted by full total",
    totalNote:
      "Pass the item price and extra charges separately. Offers sort by final total rather than sticker price.",
    notes: "Delivery estimates",
    gone: "Out of stock",
    goneNote:
      "gone disables an offer with a reason and moves it to the bottom.",
    label: "Desk lamp across three stores",
    lampStore: "Lamp & Co.",
    market: "Kettle Market",
    home: "Homewell",
    shipping: "Shipping",
    tax: "Sales tax",
    tomorrow: "Arrives tomorrow",
    friday: "Arrives Friday",
    soldOut: "Sold out",
    prices: { lampStore: 42, market: 38, home: 45 },
    shippings: { lampStore: 3, market: 9, home: 3 },
    taxes: { lampStore: 4, market: 4, home: 4 },
    write: (amount) => (amount < 0 ? `−$${-amount}` : `$${amount}`),
  },
});

function LowestTotal() {
  const t = useTexts(texts);
  return (
    <PriceOffers
      style={{ width: 460 }}
      label={t.label}
      format={t.write}
      offers={[
        {
          value: "market",
          shop: t.market,
          price: t.prices.market,
          parts: [
            { label: t.shipping, amount: t.shippings.market },
            { label: t.tax, amount: t.taxes.market },
          ],
        },
        {
          value: "lamp-store",
          shop: t.lampStore,
          price: t.prices.lampStore,
          parts: [
            { label: t.shipping, amount: t.shippings.lampStore },
            { label: t.tax, amount: t.taxes.lampStore },
          ],
        },
        {
          value: "home",
          shop: t.home,
          price: t.prices.home,
          parts: [
            { label: t.shipping, amount: t.shippings.home },
            { label: t.tax, amount: t.taxes.home },
          ],
        },
      ]}
    />
  );
}

function WithNotes() {
  const t = useTexts(texts);
  return (
    <PriceOffers
      style={{ width: 460 }}
      label={t.label}
      format={t.write}
      offers={[
        {
          value: "lamp-store",
          shop: t.lampStore,
          price: t.prices.lampStore,
          note: t.friday,
        },
        {
          value: "home",
          shop: t.home,
          price: t.prices.home,
          note: t.tomorrow,
        },
      ]}
    />
  );
}

function OneSoldOut() {
  const t = useTexts(texts);
  return (
    <PriceOffers
      style={{ width: 460 }}
      label={t.label}
      format={t.write}
      offers={[
        {
          value: "market",
          shop: t.market,
          price: t.prices.market,
          gone: t.soldOut,
        },
        {
          value: "lamp-store",
          shop: t.lampStore,
          price: t.prices.lampStore,
        },
      ]}
    />
  );
}

export default function PriceOffersDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.total} note={t.totalNote} of={LowestTotal} />
      <Example title={t.notes} of={WithNotes} />
      <Example title={t.gone} note={t.goneNote} of={OneSoldOut} />
    </Examples>
  );
}
