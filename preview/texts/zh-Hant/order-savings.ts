import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    checkout: "結帳折抵",
    checkoutNote:
      "折抵項目會由上往下依序計算，takeOff 會算出每項折抵金額與剩餘應付金額。",
    part: "部分點數折抵",
    partNote: "step 設定每次增減點數的最小單位。",
    inFull: "禮物卡全額折抵",
    advice: "列出每筆折抵明細",
    adviceDo: "每一列都標明折抵金額，以及折抵後還需付多少。",
    adviceDont: "總金額變了，卻看不出是哪一項折抵的。",
    payment: "付款",
    codeName: "優惠代碼",
    pointsName: "惠家點數",
    pointsNote: "餘額 320 點",
    giftName: "禮物卡",
    giftNote: "餘額 $500",
    pay: "付款 {amount}",
    code: "WINTER100",
    country: "TW",
    method: "card",
    currency: "TWD",
    total: 1280,
    coupon: 100,
    points: 320,
    pointWorth: 1,
    pointStep: 10,
    somePoints: 200,
    gift: 500,
  },
} satisfies FurtherTexts<typeof import("../../demos/order-savings")>;
