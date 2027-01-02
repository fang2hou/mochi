import{t as e}from"./order-summary-6abmuHnp.js";import{Ji as t,Yi as n,b as r,lu as i,x as a}from"./index-CdAl2mnB.js";var o=i(),s={title:{ja:`注文明細`,zh:`订单明细`,en:`Order summary`},group:`shopping`},c=n({ja:{basic:`支払総額の内訳`,changed:`金額が変わったとき`,changedNote:`配送方法を変えたあとなど、変更前の総額をbeforeで並べて表示できます。`,several:`複数商品の注文`,severalNote:`あとから付くポイントや別払いの費用は、総額の下にnoteで添えます。`,lamp:`リトルドーム`,lampNote:`セージ、1点`,lampPrice:`¥5,800`,bulb:`予備の電球`,bulbNote:`電球色、2点`,bulbPrice:`¥1,600`,shipping:`送料`,shippingPrice:`¥300`,fast:`お急ぎ便`,fastPrice:`¥800`,tax:`ギフト包装`,taxPrice:`¥300`,taxPriceSeveral:`¥400`,sum:`¥6,400`,fastSum:`¥6,900`,severalSum:`¥8,100`,points:`お届け後に¥300相当のポイントが付きます。`},zh:{basic:`费用构成一目了然`,changed:`总价变动对比`,changedNote:`切换配送方式等导致总价变化时，传入 before 可在现价旁保留原总价。`,several:`多件商品与返还说明`,severalNote:`note 显示在总价下方，适合注明收货后返还或另行结算的部分。`,lamp:`小圆顶灯`,lampNote:`鼠尾草绿，1件`,lampPrice:`¥259`,bulb:`备用灯泡`,bulbNote:`暖白光，2只`,bulbPrice:`¥48`,shipping:`运费`,shippingPrice:`¥8`,fast:`加急快递`,fastPrice:`¥22`,tax:`礼盒包装`,taxPrice:`¥12`,taxPriceSeveral:`¥15`,sum:`¥279`,fastSum:`¥293`,severalSum:`¥330`,points:`确认收货后返价值 ¥10 的积分。`},en:{basic:`Full price breakdown`,changed:`Updated total`,changedNote:`before shows the previous total next to the updated one, such as after switching shipping speed.`,several:`Multiple items`,severalNote:`note below the total covers perks credited later or fees paid separately.`,lamp:`Little Dome`,lampNote:`Sage, qty 1`,lampPrice:`$42`,bulb:`Spare bulb`,bulbNote:`Warm white, qty 2`,bulbPrice:`$12`,shipping:`Shipping`,shippingPrice:`$3`,fast:`Express shipping`,fastPrice:`$9`,tax:`Sales tax`,taxPrice:`$4`,taxPriceSeveral:`$5`,sum:`$49`,fastSum:`$55`,severalSum:`$62`,points:`$2 in rewards points added after delivery.`}},`order-summary.texts`);function l(){let n=t(c);return(0,o.jsx)(e,{style:{width:400},items:[{id:`lamp`,name:n.lamp,note:n.lampNote,amount:n.lampPrice}],parts:[[n.shipping,n.shippingPrice],[n.tax,n.taxPrice]],total:n.sum})}function u(){let n=t(c);return(0,o.jsx)(e,{style:{width:400},items:[{id:`lamp`,name:n.lamp,note:n.lampNote,amount:n.lampPrice}],parts:[[n.fast,n.fastPrice],[n.tax,n.taxPrice]],total:n.fastSum,before:n.sum})}function d(){let n=t(c);return(0,o.jsx)(e,{style:{width:400},items:[{id:`lamp`,name:n.lamp,note:n.lampNote,amount:n.lampPrice},{id:`bulb`,name:n.bulb,note:n.bulbNote,amount:n.bulbPrice}],parts:[[n.shipping,n.shippingPrice],[n.tax,n.taxPriceSeveral]],total:n.severalSum,note:n.points})}function f(){let e=t(c);return(0,o.jsxs)(a,{children:[(0,o.jsx)(r,{id:`with-parts`,code:{ja:`import { OrderSummary } from "./ui/order-summary";

export function WithParts() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "リトルドーム",
          note: "セージ、1点",
          amount: "¥5,800",
        },
      ]}
      parts={[
        ["送料", "¥300"],
        ["ギフト包装", "¥300"],
      ]}
      total="¥6,400"
    />
  );
}`,zh:`import { OrderSummary } from "./ui/order-summary";

export function WithParts() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "小圆顶灯", note: "鼠尾草绿，1件", amount: "¥259" },
      ]}
      parts={[
        ["运费", "¥8"],
        ["礼盒包装", "¥12"],
      ]}
      total="¥279"
    />
  );
}`,en:`import { OrderSummary } from "./ui/order-summary";

export function WithParts() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "Little Dome", note: "Sage, qty 1", amount: "$42" },
      ]}
      parts={[
        ["Shipping", "$3"],
        ["Sales tax", "$4"],
      ]}
      total="$49"
    />
  );
}`,key:`order-summary.code.with-parts`},needs:{parts:[],packages:[]},title:e.basic,of:l}),(0,o.jsx)(r,{id:`several-items`,code:{ja:`import { OrderSummary } from "./ui/order-summary";

export function SeveralItems() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "リトルドーム",
          note: "セージ、1点",
          amount: "¥5,800",
        },
        {
          id: "bulb",
          name: "予備の電球",
          note: "電球色、2点",
          amount: "¥1,600",
        },
      ]}
      parts={[
        ["送料", "¥300"],
        ["ギフト包装", "¥400"],
      ]}
      total="¥8,100"
      note="お届け後に¥300相当のポイントが付きます。"
    />
  );
}`,zh:`import { OrderSummary } from "./ui/order-summary";

export function SeveralItems() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "小圆顶灯", note: "鼠尾草绿，1件", amount: "¥259" },
        { id: "bulb", name: "备用灯泡", note: "暖白光，2只", amount: "¥48" },
      ]}
      parts={[
        ["运费", "¥8"],
        ["礼盒包装", "¥15"],
      ]}
      total="¥330"
      note="确认收货后返价值 ¥10 的积分。"
    />
  );
}`,en:`import { OrderSummary } from "./ui/order-summary";

export function SeveralItems() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "Little Dome", note: "Sage, qty 1", amount: "$42" },
        {
          id: "bulb",
          name: "Spare bulb",
          note: "Warm white, qty 2",
          amount: "$12",
        },
      ]}
      parts={[
        ["Shipping", "$3"],
        ["Sales tax", "$5"],
      ]}
      total="$62"
      note="$2 in rewards points added after delivery."
    />
  );
}`,key:`order-summary.code.several-items`},needs:{parts:[],packages:[]},title:e.several,note:e.severalNote,of:d}),(0,o.jsx)(r,{id:`changed`,code:{ja:`import { OrderSummary } from "./ui/order-summary";

export function Changed() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        {
          id: "lamp",
          name: "リトルドーム",
          note: "セージ、1点",
          amount: "¥5,800",
        },
      ]}
      parts={[
        ["お急ぎ便", "¥800"],
        ["ギフト包装", "¥300"],
      ]}
      total="¥6,900"
      before="¥6,400"
    />
  );
}`,zh:`import { OrderSummary } from "./ui/order-summary";

export function Changed() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "小圆顶灯", note: "鼠尾草绿，1件", amount: "¥259" },
      ]}
      parts={[
        ["加急快递", "¥22"],
        ["礼盒包装", "¥12"],
      ]}
      total="¥293"
      before="¥279"
    />
  );
}`,en:`import { OrderSummary } from "./ui/order-summary";

export function Changed() {
  return (
    <OrderSummary
      style={{ width: 400 }}
      items={[
        { id: "lamp", name: "Little Dome", note: "Sage, qty 1", amount: "$42" },
      ]}
      parts={[
        ["Express shipping", "$9"],
        ["Sales tax", "$4"],
      ]}
      total="$55"
      before="$49"
    />
  );
}`,key:`order-summary.code.changed`},needs:{parts:[],packages:[]},title:e.changed,note:e.changedNote,of:u})]})}export{f as default,s as meta,c as texts};