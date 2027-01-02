import{t as e}from"./price-offers-ajL__HUr.js";import{Au as t,Ji as n,b as r,qi as i,y as a}from"./index-6fS1s7VO.js";var o=t(),s={title:{ja:`ショップ別価格`,zh:`多店比价`,en:`Price offers`},group:`shopping`},c=n({ja:{total:`支払総額の安い順`,totalNote:`本体価格と内訳を渡すと、本体価格ではなく総額が一番安いショップが先頭になります。`,notes:`お届け日を添える`,gone:`売り切れのショップ`,goneNote:`選べない理由をgoneに渡すと、その候補は末尾に回ります。`,label:`デスクライトのショップ別価格`,lampStore:`あかり堂`,market:`暮らしマート`,home:`ホーム日和`,shipping:`送料`,tax:`梱包料`,tomorrow:`明日お届け`,friday:`金曜お届け`,soldOut:`在庫なし`,prices:{lampStore:5800,market:5500,home:6100},shippings:{lampStore:300,market:800,home:300},taxes:{lampStore:200,market:200,home:200},write:e=>e<0?`−¥${(-e).toLocaleString(`ja-JP`)}`:`¥${e.toLocaleString(`ja-JP`)}`},zh:{total:`按到手总价排序`,totalNote:`传入标价和各项附加费用后，组件按实际到手价从低到高排列，而不是只看标价。`,notes:`带预计送达时间`,gone:`售罄状态`,goneNote:`用 gone 说明无法选购的原因，该报价会自动移到末尾。`,label:`三家店铺的台灯报价`,lampStore:`光屿灯饰`,market:`集物市集`,home:`栖居生活`,shipping:`运费`,tax:`礼盒包装`,tomorrow:`明天送达`,friday:`周五送达`,soldOut:`已售罄`,prices:{lampStore:259,market:239,home:269},shippings:{lampStore:6,market:28,home:6},taxes:{lampStore:5,market:8,home:5},write:e=>e<0?`−¥${-e}`:`¥${e}`},en:{total:`Sorted by full total`,totalNote:`Pass the item price and extra charges separately. Offers sort by final total rather than sticker price.`,notes:`Delivery estimates`,gone:`Out of stock`,goneNote:`gone disables an offer with a reason and moves it to the bottom.`,label:`Desk lamp across three stores`,lampStore:`Lamp & Co.`,market:`Kettle Market`,home:`Homewell`,shipping:`Shipping`,tax:`Sales tax`,tomorrow:`Arrives tomorrow`,friday:`Arrives Friday`,soldOut:`Sold out`,prices:{lampStore:42,market:38,home:45},shippings:{lampStore:3,market:9,home:3},taxes:{lampStore:4,market:4,home:4},write:e=>e<0?`−$${-e}`:`$${e}`}},`price-offers.texts`);function l(){let t=i(c);return(0,o.jsx)(e,{style:{width:460},label:t.label,format:t.write,offers:[{value:`market`,shop:t.market,price:t.prices.market,parts:[{label:t.shipping,amount:t.shippings.market},{label:t.tax,amount:t.taxes.market}]},{value:`lamp-store`,shop:t.lampStore,price:t.prices.lampStore,parts:[{label:t.shipping,amount:t.shippings.lampStore},{label:t.tax,amount:t.taxes.lampStore}]},{value:`home`,shop:t.home,price:t.prices.home,parts:[{label:t.shipping,amount:t.shippings.home},{label:t.tax,amount:t.taxes.home}]}]})}function u(){let t=i(c);return(0,o.jsx)(e,{style:{width:460},label:t.label,format:t.write,offers:[{value:`lamp-store`,shop:t.lampStore,price:t.prices.lampStore,note:t.friday},{value:`home`,shop:t.home,price:t.prices.home,note:t.tomorrow}]})}function d(){let t=i(c);return(0,o.jsx)(e,{style:{width:460},label:t.label,format:t.write,offers:[{value:`market`,shop:t.market,price:t.prices.market,gone:t.soldOut},{value:`lamp-store`,shop:t.lampStore,price:t.prices.lampStore}]})}function f(){let e=i(c);return(0,o.jsxs)(r,{children:[(0,o.jsx)(a,{id:`lowest-total`,code:{ja:`import { PriceOffers } from "./ui/price-offers";

export function LowestTotal() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="デスクライトのショップ別価格"
      format={(amount) =>
        amount < 0
          ? \`−\\xA5\${(-amount).toLocaleString("ja-JP")}\`
          : \`\\xA5\${amount.toLocaleString("ja-JP")}\`
      }
      offers={[
        {
          value: "market",
          shop: "暮らしマート",
          price: 5500,
          parts: [
            { label: "送料", amount: 800 },
            { label: "梱包料", amount: 200 },
          ],
        },
        {
          value: "lamp-store",
          shop: "あかり堂",
          price: 5800,
          parts: [
            { label: "送料", amount: 300 },
            { label: "梱包料", amount: 200 },
          ],
        },
        {
          value: "home",
          shop: "ホーム日和",
          price: 6100,
          parts: [
            { label: "送料", amount: 300 },
            { label: "梱包料", amount: 200 },
          ],
        },
      ]}
    />
  );
}`,zh:`import { PriceOffers } from "./ui/price-offers";

export function LowestTotal() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="三家店铺的台灯报价"
      format={(amount) => (amount < 0 ? \`−\\xA5\${-amount}\` : \`\\xA5\${amount}\`)}
      offers={[
        {
          value: "market",
          shop: "集物市集",
          price: 239,
          parts: [
            { label: "运费", amount: 28 },
            { label: "礼盒包装", amount: 8 },
          ],
        },
        {
          value: "lamp-store",
          shop: "光屿灯饰",
          price: 259,
          parts: [
            { label: "运费", amount: 6 },
            { label: "礼盒包装", amount: 5 },
          ],
        },
        {
          value: "home",
          shop: "栖居生活",
          price: 269,
          parts: [
            { label: "运费", amount: 6 },
            { label: "礼盒包装", amount: 5 },
          ],
        },
      ]}
    />
  );
}`,en:`import { PriceOffers } from "./ui/price-offers";

export function LowestTotal() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="Desk lamp across three stores"
      format={(amount) => (amount < 0 ? \`−$\${-amount}\` : \`$\${amount}\`)}
      offers={[
        {
          value: "market",
          shop: "Kettle Market",
          price: 38,
          parts: [
            { label: "Shipping", amount: 9 },
            { label: "Sales tax", amount: 4 },
          ],
        },
        {
          value: "lamp-store",
          shop: "Lamp & Co.",
          price: 42,
          parts: [
            { label: "Shipping", amount: 3 },
            { label: "Sales tax", amount: 4 },
          ],
        },
        {
          value: "home",
          shop: "Homewell",
          price: 45,
          parts: [
            { label: "Shipping", amount: 3 },
            { label: "Sales tax", amount: 4 },
          ],
        },
      ]}
    />
  );
}`,key:`price-offers.code.lowest-total`},needs:{parts:[],packages:[]},title:e.total,note:e.totalNote,of:l}),(0,o.jsx)(a,{id:`with-notes`,code:{ja:`import { PriceOffers } from "./ui/price-offers";

export function WithNotes() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="デスクライトのショップ別価格"
      format={(amount) =>
        amount < 0
          ? \`−\\xA5\${(-amount).toLocaleString("ja-JP")}\`
          : \`\\xA5\${amount.toLocaleString("ja-JP")}\`
      }
      offers={[
        {
          value: "lamp-store",
          shop: "あかり堂",
          price: 5800,
          note: "金曜お届け",
        },
        {
          value: "home",
          shop: "ホーム日和",
          price: 6100,
          note: "明日お届け",
        },
      ]}
    />
  );
}`,zh:`import { PriceOffers } from "./ui/price-offers";

export function WithNotes() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="三家店铺的台灯报价"
      format={(amount) => (amount < 0 ? \`−\\xA5\${-amount}\` : \`\\xA5\${amount}\`)}
      offers={[
        {
          value: "lamp-store",
          shop: "光屿灯饰",
          price: 259,
          note: "周五送达",
        },
        {
          value: "home",
          shop: "栖居生活",
          price: 269,
          note: "明天送达",
        },
      ]}
    />
  );
}`,en:`import { PriceOffers } from "./ui/price-offers";

export function WithNotes() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="Desk lamp across three stores"
      format={(amount) => (amount < 0 ? \`−$\${-amount}\` : \`$\${amount}\`)}
      offers={[
        {
          value: "lamp-store",
          shop: "Lamp & Co.",
          price: 42,
          note: "Arrives Friday",
        },
        {
          value: "home",
          shop: "Homewell",
          price: 45,
          note: "Arrives tomorrow",
        },
      ]}
    />
  );
}`,key:`price-offers.code.with-notes`},needs:{parts:[],packages:[]},title:e.notes,of:u}),(0,o.jsx)(a,{id:`one-sold-out`,code:{ja:`import { PriceOffers } from "./ui/price-offers";

export function OneSoldOut() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="デスクライトのショップ別価格"
      format={(amount) =>
        amount < 0
          ? \`−\\xA5\${(-amount).toLocaleString("ja-JP")}\`
          : \`\\xA5\${amount.toLocaleString("ja-JP")}\`
      }
      offers={[
        {
          value: "market",
          shop: "暮らしマート",
          price: 5500,
          gone: "在庫なし",
        },
        {
          value: "lamp-store",
          shop: "あかり堂",
          price: 5800,
        },
      ]}
    />
  );
}`,zh:`import { PriceOffers } from "./ui/price-offers";

export function OneSoldOut() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="三家店铺的台灯报价"
      format={(amount) => (amount < 0 ? \`−\\xA5\${-amount}\` : \`\\xA5\${amount}\`)}
      offers={[
        {
          value: "market",
          shop: "集物市集",
          price: 239,
          gone: "已售罄",
        },
        {
          value: "lamp-store",
          shop: "光屿灯饰",
          price: 259,
        },
      ]}
    />
  );
}`,en:`import { PriceOffers } from "./ui/price-offers";

export function OneSoldOut() {
  return (
    <PriceOffers
      style={{ width: 460 }}
      label="Desk lamp across three stores"
      format={(amount) => (amount < 0 ? \`−$\${-amount}\` : \`$\${amount}\`)}
      offers={[
        {
          value: "market",
          shop: "Kettle Market",
          price: 38,
          gone: "Sold out",
        },
        {
          value: "lamp-store",
          shop: "Lamp & Co.",
          price: 42,
        },
      ]}
    />
  );
}`,key:`price-offers.code.one-sold-out`},needs:{parts:[],packages:[]},title:e.gone,note:e.goneNote,of:d})]})}export{f as default,s as meta,c as texts};