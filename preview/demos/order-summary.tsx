import { OrderSummary } from "../../registry/ui/order-summary";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "注文明細", zh: "订单明细", en: "Order summary" },
  group: "agents",
  order: 40,
};

export const texts = defineTexts({
  ja: {
    basic: "支払総額の内訳",
    changed: "金額が変わったとき",
    changedNote:
      "配送方法を変えたあとなど、変更前の総額をbeforeで並べて表示できます。",
    several: "複数商品の注文",
    severalNote:
      "あとから付くポイントや別払いの費用は、総額の下にnoteで添えます。",
    lamp: "リトルドーム",
    lampNote: "セージ、1点",
    lampPrice: "¥5,800",
    bulb: "予備の電球",
    bulbNote: "電球色、2点",
    bulbPrice: "¥1,600",
    shipping: "送料",
    shippingPrice: "¥300",
    fast: "お急ぎ便",
    fastPrice: "¥800",
    tax: "ギフト包装",
    taxPrice: "¥300",
    taxPriceSeveral: "¥400",
    sum: "¥6,400",
    fastSum: "¥6,900",
    severalSum: "¥8,100",
    points: "お届け後に¥300相当のポイントが付きます。",
  },
  zh: {
    basic: "费用构成一目了然",
    changed: "总价变动对比",
    changedNote:
      "切换配送方式等导致总价变化时，传入 before 可在现价旁保留原总价。",
    several: "多件商品与返还说明",
    severalNote: "note 显示在总价下方，适合注明收货后返还或另行结算的部分。",
    lamp: "小圆顶灯",
    lampNote: "鼠尾草绿，1件",
    lampPrice: "¥259",
    bulb: "备用灯泡",
    bulbNote: "暖白光，2只",
    bulbPrice: "¥48",
    shipping: "运费",
    shippingPrice: "¥8",
    fast: "加急快递",
    fastPrice: "¥22",
    tax: "礼盒包装",
    taxPrice: "¥12",
    taxPriceSeveral: "¥15",
    sum: "¥279",
    fastSum: "¥293",
    severalSum: "¥330",
    points: "确认收货后返价值 ¥10 的积分。",
  },
  en: {
    basic: "Full price breakdown",
    changed: "Updated total",
    changedNote:
      "before shows the previous total next to the updated one, such as after switching shipping speed.",
    several: "Multiple items",
    severalNote:
      "note below the total covers perks credited later or fees paid separately.",
    lamp: "Little Dome",
    lampNote: "Sage, qty 1",
    lampPrice: "$42",
    bulb: "Spare bulb",
    bulbNote: "Warm white, qty 2",
    bulbPrice: "$12",
    shipping: "Shipping",
    shippingPrice: "$3",
    fast: "Express shipping",
    fastPrice: "$9",
    tax: "Sales tax",
    taxPrice: "$4",
    taxPriceSeveral: "$5",
    sum: "$49",
    fastSum: "$55",
    severalSum: "$62",
    points: "$2 in rewards points added after delivery.",
  },
});

function WithParts() {
  const t = useTexts(texts);
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: t.lamp, note: t.lampNote, amount: t.lampPrice },
      ]}
      parts={[
        [t.shipping, t.shippingPrice],
        [t.tax, t.taxPrice],
      ]}
      total={t.sum}
    />
  );
}

function Changed() {
  const t = useTexts(texts);
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: t.lamp, note: t.lampNote, amount: t.lampPrice },
      ]}
      parts={[
        [t.fast, t.fastPrice],
        [t.tax, t.taxPrice],
      ]}
      total={t.fastSum}
      before={t.sum}
    />
  );
}

function SeveralItems() {
  const t = useTexts(texts);
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: t.lamp, note: t.lampNote, amount: t.lampPrice },
        { id: "bulb", name: t.bulb, note: t.bulbNote, amount: t.bulbPrice },
      ]}
      parts={[
        [t.shipping, t.shippingPrice],
        [t.tax, t.taxPriceSeveral],
      ]}
      total={t.severalSum}
      note={t.points}
    />
  );
}

export default function OrderSummaryDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={WithParts} />
      <Example title={t.several} note={t.severalNote} of={SeveralItems} />
      <Example title={t.changed} note={t.changedNote} of={Changed} />
    </Examples>
  );
}
