var e={texts:{total:`以實付總額排序`,totalNote:`傳入標價與各項費用後，總額最低的賣場會排在第一，而非標價最低的那家。`,notes:`顯示到貨時間`,gone:`商品售完`,goneNote:`gone 用來說明無法選購的原因，並將該筆報價移到最後。`,label:`三家賣場的檯燈報價`,lampStore:`日日燈室`,market:`開木市集`,home:`禾屋生活`,shipping:`運費`,tax:`包裝費`,tomorrow:`明天送達`,friday:`週五送達`,soldOut:`已售完`,prices:{lampStore:780,market:730,home:820},shippings:{lampStore:60,market:130,home:60},taxes:{lampStore:40,market:40,home:40},write:e=>e<0?`−NT$${-e}`:`NT$${e}`},code:{"lowest-total":`import { PriceOffers } from "./ui/price-offers";

export function LowestTotal() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="三家賣場的檯燈報價"
      format={(amount) => (amount < 0 ? \`−NT$\${-amount}\` : \`NT$\${amount}\`)}
      offers={[
        {
          value: "market",
          shop: "開木市集",
          price: 730,
          parts: [
            { label: "運費", amount: 130 },
            { label: "包裝費", amount: 40 },
          ],
        },
        {
          value: "lamp-store",
          shop: "日日燈室",
          price: 780,
          parts: [
            { label: "運費", amount: 60 },
            { label: "包裝費", amount: 40 },
          ],
        },
        {
          value: "home",
          shop: "禾屋生活",
          price: 820,
          parts: [
            { label: "運費", amount: 60 },
            { label: "包裝費", amount: 40 },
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
      label="三家賣場的檯燈報價"
      format={(amount) => (amount < 0 ? \`−NT$\${-amount}\` : \`NT$\${amount}\`)}
      offers={[
        {
          value: "lamp-store",
          shop: "日日燈室",
          price: 780,
          note: "週五送達",
        },
        {
          value: "home",
          shop: "禾屋生活",
          price: 820,
          note: "明天送達",
        },
      ]}
    />
  );
}`,"one-sold-out":`import { PriceOffers } from "./ui/price-offers";

export function OneSoldOut() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="三家賣場的檯燈報價"
      format={(amount) => (amount < 0 ? \`−NT$\${-amount}\` : \`NT$\${amount}\`)}
      offers={[
        {
          value: "market",
          shop: "開木市集",
          price: 730,
          gone: "已售完",
        },
        {
          value: "lamp-store",
          shop: "日日燈室",
          price: 780,
        },
      ]}
    />
  );
}`}};export{e as default};