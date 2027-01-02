var e={texts:{total:`최종 결제액 기준 정렬`,totalNote:`표시 가격과 세부 비용을 넘기면 상품가가 아니라 최종 결제액이 가장 낮은 판매처가 맨 위에 옵니다.`,notes:`도착 예정일 표시`,gone:`품절 처리`,goneNote:`gone에 선택할 수 없는 이유를 넘기면 해당 판매처가 맨 아래로 내려갑니다.`,label:`판매처 세 곳의 책상 스탠드 가격`,lampStore:`조명공방`,market:`한결마켓`,home:`리빙숲`,shipping:`배송비`,tax:`안전 포장비`,tomorrow:`내일 도착`,friday:`금요일 도착`,soldOut:`품절`,prices:{lampStore:45e3,market:43e3,home:48e3},shippings:{lampStore:2500,market:6e3,home:3e3},taxes:{lampStore:1500,market:1500,home:1500},write:e=>e<0?`−₩${(-e).toLocaleString(`ko-KR`)}`:`₩${e.toLocaleString(`ko-KR`)}`},code:{"lowest-total":`import { PriceOffers } from "./ui/price-offers";

export function LowestTotal() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="판매처 세 곳의 책상 스탠드 가격"
      format={(amount) =>
        amount < 0
          ? \`−₩\${(-amount).toLocaleString("ko-KR")}\`
          : \`₩\${amount.toLocaleString("ko-KR")}\`
      }
      offers={[
        {
          value: "market",
          shop: "한결마켓",
          price: 43000,
          parts: [
            { label: "배송비", amount: 6000 },
            { label: "안전 포장비", amount: 1500 },
          ],
        },
        {
          value: "lamp-store",
          shop: "조명공방",
          price: 45000,
          parts: [
            { label: "배송비", amount: 2500 },
            { label: "안전 포장비", amount: 1500 },
          ],
        },
        {
          value: "home",
          shop: "리빙숲",
          price: 48000,
          parts: [
            { label: "배송비", amount: 3000 },
            { label: "안전 포장비", amount: 1500 },
          ],
        },
      ]}
    />
  );
}`,"with-notes":`import { PriceOffers } from "./ui/price-offers";

export function WithNotes() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="판매처 세 곳의 책상 스탠드 가격"
      format={(amount) =>
        amount < 0
          ? \`−₩\${(-amount).toLocaleString("ko-KR")}\`
          : \`₩\${amount.toLocaleString("ko-KR")}\`
      }
      offers={[
        {
          value: "lamp-store",
          shop: "조명공방",
          price: 45000,
          note: "금요일 도착",
        },
        {
          value: "home",
          shop: "리빙숲",
          price: 48000,
          note: "내일 도착",
        },
      ]}
    />
  );
}`,"one-sold-out":`import { PriceOffers } from "./ui/price-offers";

export function OneSoldOut() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="판매처 세 곳의 책상 스탠드 가격"
      format={(amount) =>
        amount < 0
          ? \`−₩\${(-amount).toLocaleString("ko-KR")}\`
          : \`₩\${amount.toLocaleString("ko-KR")}\`
      }
      offers={[
        {
          value: "market",
          shop: "한결마켓",
          price: 43000,
          gone: "품절",
        },
        {
          value: "lamp-store",
          shop: "조명공방",
          price: 45000,
        },
      ]}
    />
  );
}`}};export{e as default};