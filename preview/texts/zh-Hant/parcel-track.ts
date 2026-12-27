import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    way: "配送進度",
    wayNote: "current 代表包裹目前所在的階段，排在前面的步驟都會視為已完成。",
    moving: "推進狀態",
    move: "下一步",
    restart: "重新開始",
    cancelled: "已取消訂單",
    label: "包裹配送進度",
    ordered: "已下單",
    packed: "已包裝",
    shipped: "配送中",
    delivered: "已送達",
    orderedAt: "1月19日",
    packedAt: "1月20日",
    shippedAt: "1月20日",
    deliveredAt: "1月21日",
    withFacts: "搭配訂單資訊",
    number: "訂單編號",
    arrival: "預計送達",
    sendTo: "收件地址",
    address: "台北市大安區仁愛路四段112巷8號5樓",
  },
} satisfies FurtherTexts<typeof import("../../demos/parcel-track")>;
