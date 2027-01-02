var e={texts:{basic:`결제 금액 내역`,changed:`바뀐 합계 비교`,changedNote:`배송 방법을 바꿨을 때처럼 이전 금액을 함께 보여 주려면 before에 이전 합계를 넘깁니다.`,several:`여러 상품 주문`,severalNote:`합계 아래의 note에는 추후 적립되는 혜택이나 별도로 결제되는 항목을 적습니다.`,lamp:`미니 돔`,lampNote:`세이지, 1개`,lampPrice:`₩45,000`,bulb:`여분 전구`,bulbNote:`전구색, 2개`,bulbPrice:`₩12,000`,shipping:`배송비`,shippingPrice:`₩3,000`,fast:`당일 특급배송`,fastPrice:`₩7,000`,tax:`선물 포장`,taxPrice:`₩2,000`,taxPriceSeveral:`₩3,000`,sum:`₩50,000`,fastSum:`₩54,000`,severalSum:`₩63,000`,points:`배송 완료 후 적립금 ₩1,800이 지급됩니다.`},code:{"with-parts":`import { OrderSummary } from "./ui/order-summary";

export function WithParts() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "미니 돔", note: "세이지, 1개", amount: "₩45,000" },
      ]}
      parts={[
        ["배송비", "₩3,000"],
        ["선물 포장", "₩2,000"],
      ]}
      total="₩50,000"
    />
  );
}`,"several-items":`import { OrderSummary } from "./ui/order-summary";

export function SeveralItems() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "미니 돔", note: "세이지, 1개", amount: "₩45,000" },
        {
          id: "bulb",
          name: "여분 전구",
          note: "전구색, 2개",
          amount: "₩12,000",
        },
      ]}
      parts={[
        ["배송비", "₩3,000"],
        ["선물 포장", "₩3,000"],
      ]}
      total="₩63,000"
      note="배송 완료 후 적립금 ₩1,800이 지급됩니다."
    />
  );
}`,changed:`import { OrderSummary } from "./ui/order-summary";

export function Changed() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "미니 돔", note: "세이지, 1개", amount: "₩45,000" },
      ]}
      parts={[
        ["당일 특급배송", "₩7,000"],
        ["선물 포장", "₩2,000"],
      ]}
      total="₩54,000"
      before="₩50,000"
    />
  );
}`}};export{e as default};