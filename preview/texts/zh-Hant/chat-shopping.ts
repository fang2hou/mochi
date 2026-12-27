import type { FurtherTexts } from "../../src/define-texts";

export default {
  shoppingTexts: {
    title: "購物",
    note: "助理會先挑出三款禮物做比較，等確認後才下單。點選你更在意的條件，推薦順序就會跟著調整。",
    ask: "我妹筱涵週六生日，想買台磨豆機送她。預算 NT$3,500 以內，週五前要收到，可以幫我找一台並下單嗎？",
    currency: "TWD",
    sign: "NT$",
    limit: 3500,
    step: 10,
    goods: {
      compact: {
        name: "山霧迷你磨豆機",
        kind: "電動，錐刀",
        reason: "一鍵就能磨好，運轉時間短，不太會吵醒家人。",
        drawback: "三款裡面價格最高。",
      },
      hand: {
        name: "森木手搖磨豆機",
        kind: "手搖，不鏽鋼刀盤",
        reason: "聲音只比攪拌咖啡大一點，早上用也很安靜。",
        drawback: "手搖大約要90秒，而且目前只有14則評價。",
      },
      basic: {
        name: "日初平刀磨豆機",
        kind: "電動，平刀",
        reason: "價格最實惠，而且最快送達。",
        drawback: "運轉聲偏大，且原廠未標示重量。",
      },
    },
    criteria: {
      quiet: "更安靜",
      price: "更便宜",
      easy: "更省力",
      soon: "更快到貨",
    },
    leads: {
      none: (name) => `照你提到的需求，${name}最合適。`,
      quiet: (name) => `如果比較在意安靜，${name}會排第一。`,
      price: (name) => `如果預算優先，${name}會排第一。`,
      easy: (name) => `如果想省力一點，${name}會排第一。`,
      soon: (name) => `如果希望早點收到，${name}會排第一。`,
      several: (name) => `把這些條件加起來看，${name}會排第一。`,
    },
    choice: "咖啡磨豆機",
    noise: (decibels) => `${decibels} dB`,
    searching: (done, all) =>
      `已找完 ${all} 家賣場中的 ${done} 家，可以先看目前找到的款式。`,
    searched: (all) => `已搜尋 ${all} 家賣場，皆排除廣告贊助商品。`,
    compare: "比較這三款",
    rows: {
      noise: { label: "音量" },
      time: {
        label: "磨2杯時間",
        values: { compact: "20秒", hand: "90秒", basic: "15秒" },
      },
      width: {
        label: "機身寬度",
        values: { compact: "12 cm", hand: "5.5 cm", basic: "16 cm" },
      },
      weight: { label: "重量", values: { compact: "1.4 kg", hand: "550 g" } },
      reviews: {
        label: "評價數",
        values: { compact: "2,140", hand: "14", basic: "860" },
      },
      grind: { label: "研磨粗細", value: "可調整，由細到粗" },
      warranty: { label: "保固", value: "2年" },
      returns: { label: "退貨政策", value: "30天內免費退貨" },
    },
    shops: { s1: "青焙選物", s2: "開木市集", s3: "禾屋生活" },
    offers: {
      compact: {
        s1: { price: 3280, shipping: 0, tax: 0, coupon: 0, points: 150 },
        s2: { price: 3190, shipping: 120, tax: 0, coupon: 0, points: 60 },
        s3: { price: 3350, shipping: 0, tax: 0, coupon: 0, points: 160 },
      },
      hand: {
        s1: { price: 2480, shipping: 0, tax: 0, coupon: 0, points: 100 },
        s2: { price: 2390, shipping: 100, tax: 0, coupon: 0, points: 50 },
        s3: { price: 2520, shipping: 0, tax: 0, coupon: 0, points: 110 },
      },
      basic: {
        s1: { price: 1680, shipping: 100, tax: 0, coupon: 0, points: 50 },
        s2: { price: 1750, shipping: 0, tax: 0, coupon: 0, points: 80 },
        s3: { price: 1790, shipping: 0, tax: 0, coupon: 0, points: 90 },
      },
    },
    parts: {
      shipping: "運費",
      tax: "稅金",
      coupon: "折價券",
      points: "點數折抵",
    },
    free: "免費",
    prices: (name) => `${name}在三家賣場的價格`,
    arrives: (day) => `${day}送達`,
    history: (low, high) =>
      `近半年價格介於 ${low} 到 ${high} 之間，再等也不太會更便宜。`,
    historyLabel: "近半年價格走勢",
    take: (name) => `選購${name}`,
    taken: "已選擇",
    colour: "顏色",
    colours: { cream: "奶油白", black: "霧面黑", sage: "鼠尾草綠" },
    quantity: "數量",
    pieces: (count) => `數量 ${count}`,
    sendTo: "收件地點",
    places: {
      home: { name: "住家", address: "台北市大安區仁愛路四段112巷8號5樓" },
      gift: { name: "筱涵", address: "新北市板橋區文化路一段268號11樓之2" },
      pickup: {
        name: "超商取貨",
        address: "台北市大安區安和門市（安和路一段95號）",
      },
      other: { name: "其他地址" },
    },
    street: "街道與門牌地址",
    city: "縣市、行政區與郵遞區號",
    arrival: "預計送達",
    payWith: "付款方式",
    card: { name: "Visa 末四碼 4242", note: "有效期限至2029年8月" },
    pays: ["apple-pay", "cash"],
    pointsLater: (amount) => `送達後將回饋價值 ${amount} 的點數。`,
    buy: (name, shop, sum) => `在${shop}以 ${sum} 購買${name}`,
    needsAddress: "請先填寫收件地址。",
    gone: (colour, shop) => `${shop}的${colour}剛售完`,
    goneNote: "目前尚未下單，也未扣款。以下是最接近的選擇：",
    takeColour: (colour) => `改選同價位的${colour}`,
    takeShop: (shop, more) => `改向${shop}購買同色（${more}）`,
    bought: "已下單",
    order: "訂單",
    number: "訂單編號",
    numbers: { s1: "CB-48213", s2: "KM-70596", s3: "HW-31847" },
    track: "包裹配送進度",
    trackSteps: {
      ordered: "已下單",
      packed: "已包裝",
      way: "配送中",
      there: "已送達",
    },
    changeUntil: (time) =>
      `今天 ${time} 前可免費更改顏色、收件地址或取消訂單。送達後30天內可免費退貨。`,
    changeColour: "更改顏色",
    changeTo: (colour) => `改為${colour}`,
    cancel: "取消訂單",
    cancelYes: "取消訂單",
    cancelTitle: "確定要取消這筆訂單嗎？",
    cancelBody: (name, sum) => `${name}將不會出貨，${sum} 會退回原付款方式。`,
    cancelled: (sum) => `已取消訂單，${sum} 會在5天內退回原付款方式。`,
    keep: "保留訂單",
    newPlace: "新收件地址",
    redirectNote: "更改地址免收費用，送達日期也不變。",
    redirect: (place) => `改寄到${place}`,
    redirected: "已更改地址",
    marks:
      "此處僅供操作體驗，不會實際下單或扣款。付款服務標誌皆歸各該所有人所有。",
    scripts: {
      "我妹筱涵週六生日，想買台磨豆機送她。預算 NT$3,500 以內，週五前要收到，可以幫我找一台並下單嗎？":
        {
          text: "沒問題，先問兩個小問題，好幫她挑適合的類型：",
          inquiry: {
            questions: [
              {
                id: "early",
                kind: "single",
                question: "她磨豆時家裡還有人在睡覺嗎？",
                options: [
                  { value: "yes", label: "有，通常一大早沖" },
                  { value: "no", label: "沒有，音量不影響" },
                ],
                placeholder: "其他情況",
              },
              {
                id: "cups",
                kind: "single",
                question: "她一次大概沖多少咖啡？",
                options: [
                  { value: "few", label: "一兩杯" },
                  { value: "many", label: "一整壺" },
                ],
                placeholder: "其他份量",
              },
            ],
            then: {
              steps: [
                {
                  plan: "搜尋 NT$3,500 以內的磨豆機",
                  result: "找到 3 款可在週五前送達的商品",
                  detail:
                    "以含運費並折抵點數後的實付總額計算，已排除廣告贊助商品。",
                  ms: 1500,
                },
              ],
              text: "這三款都在預算內，而且週五前收得到。告訴我你比較在意哪一點，我幫你重新排序。",
              work: {
                kind: "shopping",
                given: { early: "{early}", cups: "{cups}" },
              },
            },
          },
        },
      chosen: {
        text: "那就選 **{name}**。請確認顏色、收件地點與付款方式，按下購買按鈕前都不會送出訂單。",
        work: { kind: "order", given: { goods: "{goods}", shop: "{shop}" } },
      },
      ordered: {
        steps: [
          { plan: "正在送出訂單", result: "{store}已確認訂單", ms: 1300 },
        ],
        text: "已下單，總計 **{sum}**。{name}預計 {day}送達，趕得上週六慶生。",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
        next: ["可以改寄到別的地址嗎？"],
      },
      "可以改寄到別的地址嗎？": {
        steps: [
          {
            plan: "向賣場確認出貨狀態",
            result: "目前仍可更改收件地址",
            ms: 1300,
          },
        ],
        text: "可以，包裹還沒裝箱。要改寄到哪裡？",
        work: {
          kind: "redirect",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
        },
      },
      redirected: {
        text: "改好了，包裹會改寄到 **{address}**，一樣在 {day}送達。",
        work: {
          kind: "parcel",
          given: {
            goods: "{goods}",
            shop: "{shop}",
            colour: "{colour}",
            quantity: "{quantity}",
            place: "{place}",
            address: "{address}",
            sum: "{sum}",
          },
          isResult: true,
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/shopping-texts")>;
