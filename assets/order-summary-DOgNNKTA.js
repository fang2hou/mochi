var e={texts:{basic:`列出金額明細`,changed:`總金額變動`,changedNote:`改選其他配送方式後，可用 before 在新總額旁保留原本的金額作對照。`,several:`多項商品`,severalNote:`總額下方的 note 適合說明事後回饋的點數或另行支付的費用。`,lamp:`圓頂小檯燈`,lampNote:`鼠尾草綠，數量 1`,lampPrice:`NT$780`,bulb:`備用燈泡`,bulbNote:`暖白光，數量 2`,bulbPrice:`NT$100`,shipping:`運費`,shippingPrice:`NT$60`,fast:`快捷宅配`,fastPrice:`NT$140`,tax:`禮品包裝`,taxPrice:`NT$40`,taxPriceSeveral:`NT$50`,sum:`NT$880`,fastSum:`NT$960`,severalSum:`NT$990`,points:`送達後將回饋價值 NT$30 的點數。`},code:{"with-parts":`import { OrderSummary } from "./ui/order-summary";

export function WithParts() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "圓頂小檯燈",
          note: "鼠尾草綠，數量 1",
          amount: "NT$780",
        },
      ]}
      parts={[
        ["運費", "NT$60"],
        ["禮品包裝", "NT$40"],
      ]}
      total="NT$880"
    />
  );
}`,"several-items":`import { OrderSummary } from "./ui/order-summary";

export function SeveralItems() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "圓頂小檯燈",
          note: "鼠尾草綠，數量 1",
          amount: "NT$780",
        },
        {
          id: "bulb",
          name: "備用燈泡",
          note: "暖白光，數量 2",
          amount: "NT$100",
        },
      ]}
      parts={[
        ["運費", "NT$60"],
        ["禮品包裝", "NT$50"],
      ]}
      total="NT$990"
      note="送達後將回饋價值 NT$30 的點數。"
    />
  );
}`,changed:`import { OrderSummary } from "./ui/order-summary";

export function Changed() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "圓頂小檯燈",
          note: "鼠尾草綠，數量 1",
          amount: "NT$780",
        },
      ]}
      parts={[
        ["快捷宅配", "NT$140"],
        ["禮品包裝", "NT$40"],
      ]}
      total="NT$960"
      before="NT$880"
    />
  );
}`}};export{e as default};