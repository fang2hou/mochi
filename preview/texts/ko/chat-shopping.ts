import type { FurtherTexts } from "../../src/define-texts";

export default {
  shoppingTexts: {
    title: "선물 고르고 주문하기",
    note: "에이전트가 조건에 맞는 선물 후보 세 가지를 찾아 비교하고, 승인을 받은 뒤 주문합니다. 중요하게 보는 기준을 고르면 추천 순서가 달라집니다.",
    ask: "토요일이 동생 지은이 생일이라 커피 그라인더를 선물하려고 해. 예산은 15만 원까지고 금요일까지는 꼭 도착해야 하는데, 괜찮은 걸로 찾아서 주문해 줄래?",
    currency: "KRW",
    sign: "₩",
    limit: 150000,
    step: 1000,
    goods: {
      compact: {
        name: "소담 컴팩트",
        kind: "전동식, 코니컬 버",
        reason:
          "버튼 한 번이면 짧게 갈려서 아침에도 주변이 오래 시끄럽지 않습니다.",
        drawback: "세 제품 가운데 가격이 가장 높습니다.",
      },
      hand: {
        name: "결 핸드밀",
        kind: "수동식, 스테인리스 버",
        reason: "잔을 젓는 정도로 조용해서 이른 아침에도 부담이 없습니다.",
        drawback: "손으로 90초쯤 돌려야 하고 후기가 14건뿐입니다.",
      },
      basic: {
        name: "담백 베이직",
        kind: "전동식, 플랫 버",
        reason: "가장 저렴하고 세 제품 중 제일 먼저 도착합니다.",
        drawback: "소음이 크고 제조사에서 무게를 밝히지 않았습니다.",
      },
    },
    criteria: {
      quiet: "더 조용한 것",
      price: "더 저렴한 것",
      easy: "간편한 작동",
      soon: "빠른 도착",
    },
    leads: {
      none: (name) => `알려 주신 조건에는 ${name} 모델이 가장 잘 맞아요.`,
      quiet: (name) => `소음을 가장 신경 쓰신다면 ${name} 모델이 1순위예요.`,
      price: (name) => `가격을 우선하면 ${name} 모델이 1순위예요.`,
      easy: (name) => `간편하게 쓰는 걸 우선하면 ${name} 모델이 1순위예요.`,
      soon: (name) => `빨리 받는 게 중요하다면 ${name} 모델이 1순위예요.`,
      several: (name) =>
        `고르신 기준을 모두 합치면 ${name} 모델이 가장 앞서요.`,
    },
    choice: "커피 그라인더",
    noise: (decibels) => `${decibels}dB`,
    searching: (done, all) =>
      `판매처 ${all}곳 중 ${done}곳을 확인했어요. 찾은 결과부터 먼저 보실 수 있어요.`,
    searched: (all) => `판매처 ${all}곳 검색 완료, 광고 상품 제외`,
    compare: "세 제품 한눈에 비교",
    rows: {
      noise: { label: "소음" },
      time: {
        label: "2잔 분쇄 시간",
        values: { compact: "20초", hand: "90초", basic: "15초" },
      },
      width: {
        label: "가로 폭",
        values: { compact: "12cm", hand: "5.5cm", basic: "16cm" },
      },
      weight: { label: "무게", values: { compact: "1.4kg", hand: "550g" } },
      reviews: {
        label: "리뷰 수",
        values: { compact: "2,140건", hand: "14건", basic: "860건" },
      },
      grind: {
        label: "분쇄도 조절",
        value: "고운 입자부터 굵은 입자까지 단계 조절",
      },
      warranty: { label: "보증 기간", value: "2년" },
      returns: { label: "반품", value: "30일 이내 무료 반품" },
    },
    shops: { s1: "원두상회", s2: "한결마켓", s3: "리빙숲" },
    offers: {
      compact: {
        s1: { price: 138000, shipping: 0, tax: 0, coupon: 0, points: 5500 },
        s2: { price: 135000, shipping: 3500, tax: 0, coupon: 0, points: 2000 },
        s3: { price: 142000, shipping: 0, tax: 0, coupon: 0, points: 3000 },
      },
      hand: {
        s1: { price: 98000, shipping: 0, tax: 0, coupon: 0, points: 3900 },
        s2: { price: 95000, shipping: 3000, tax: 0, coupon: 0, points: 1500 },
        s3: { price: 102000, shipping: 0, tax: 0, coupon: 0, points: 3000 },
      },
      basic: {
        s1: { price: 69000, shipping: 3000, tax: 0, coupon: 0, points: 1400 },
        s2: { price: 72000, shipping: 0, tax: 0, coupon: 0, points: 2800 },
        s3: { price: 75000, shipping: 0, tax: 0, coupon: 0, points: 2500 },
      },
    },
    parts: {
      shipping: "배송비",
      tax: "부가세",
      coupon: "쿠폰",
      points: "적립금",
    },
    free: "무료",
    prices: (name) => `${name} 판매처별 가격`,
    arrives: (day) => `${day} 도착`,
    history: (low, high) =>
      `최근 6개월 동안 ${low}에서 ${high} 사이였어요. 더 기다려도 가격 차이는 크지 않을 것 같아요.`,
    historyLabel: "최근 6개월 가격 추이",
    take: (name) => `${name}에서 주문 진행`,
    taken: "선택됨",
    colour: "색상",
    colours: { cream: "크림", black: "블랙", sage: "세이지" },
    quantity: "수량",
    pieces: (count) => `${count}개`,
    sendTo: "배송지",
    places: {
      home: { name: "집", address: "서울특별시 마포구 성미산로 42, 302호" },
      gift: {
        name: "지은",
        address: "경기도 성남시 분당구 정자일로 156, 804호",
      },
      pickup: {
        name: "편의점 픽업",
        address: "서울특별시 마포구 월드컵북로 68 한별편의점 연남점",
      },
      other: { name: "새 배송지 입력" },
    },
    street: "도로명 주소 및 상세주소",
    city: "시군구 및 우편번호",
    arrival: "도착 예정",
    payWith: "결제 수단",
    card: { name: "Visa 4242", note: "2029년 8월 만료" },
    pays: ["apple-pay", "bank"],
    pointsLater: (amount) => `배송 완료 후 적립금 ${amount}이 지급됩니다.`,
    buy: (name, shop, sum) => `${shop}에서 ${name} ${sum} 결제`,
    needsAddress: "먼저 주소를 입력해 주세요.",
    gone: (colour, shop) => `${shop}에서 ${colour} 색상이 방금 품절되었어요`,
    goneNote:
      "아직 주문이나 결제는 진행되지 않았어요. 가장 비슷한 대안은 아래와 같아요.",
    takeColour: (colour) => `같은 가격으로 ${colour} 색상 선택`,
    takeShop: (shop, more) => `${shop}에서 같은 색상 주문 (${more})`,
    bought: "주문 완료",
    order: "주문 내역",
    number: "주문번호",
    numbers: { s1: "WD-48213", s2: "HG-70596", s3: "LS-31847" },
    track: "배송 현황",
    trackSteps: {
      ordered: "주문 완료",
      packed: "상품 준비",
      way: "배송 중",
      there: "배송 완료",
    },
    changeUntil: (time) =>
      `오늘 ${time}까지 색상이나 배송지를 바꾸거나 무료로 취소할 수 있어요. 배송 완료 후에는 30일 이내 무료 반품이 가능해요.`,
    changeColour: "색상 변경",
    changeTo: (colour) => `${colour} 색상으로 변경`,
    cancel: "주문 취소",
    cancelYes: "주문 취소",
    cancelTitle: "이 주문을 취소할까요?",
    cancelBody: (name, sum) =>
      `${name} 발송이 취소되며 결제하신 수단으로 ${sum}이 환불됩니다.`,
    cancelled: (sum) =>
      `주문이 취소되었어요. 영업일 기준 5일 안에 결제 수단으로 ${sum}이 환불됩니다.`,
    keep: "주문 유지",
    newPlace: "새 배송지",
    redirectNote: "배송지 변경은 무료이며 도착 예정일도 그대로 유지됩니다.",
    redirect: (place) => `${place}(으)로 배송지 변경`,
    redirected: "배송지 변경 완료",
    marks:
      "예시 화면이므로 실제 주문이나 결제는 이루어지지 않습니다. 결제 서비스 로고의 권리는 각 소유자에게 있습니다.",
    scripts: {
      "토요일이 동생 지은이 생일이라 커피 그라인더를 선물하려고 해. 예산은 15만 원까지고 금요일까지는 꼭 도착해야 하는데, 괜찮은 걸로 찾아서 주문해 줄래?":
        {
          text: "좋아요. 동생분께 맞는 방식을 고르려면 두 가지만 먼저 여쭤볼게요.",
          inquiry: {
            questions: [
              {
                id: "early",
                kind: "single",
                question: "다른 사람이 자는 시간대에 커피를 내리는 편인가요?",
                options: [
                  { value: "yes", label: "네, 이른 아침에 내려요" },
                  { value: "no", label: "아니요, 소음은 상관없어요" },
                ],
                placeholder: "직접 입력",
              },
              {
                id: "cups",
                kind: "single",
                question: "한 번에 보통 몇 잔 정도 내리나요?",
                options: [
                  { value: "few", label: "한두 잔씩" },
                  { value: "many", label: "여러 잔을 한꺼번에" },
                ],
                placeholder: "직접 입력",
              },
            ],
            then: {
              steps: [
                {
                  plan: "15만 원 이하 커피 그라인더 검색 중",
                  result: "금요일까지 도착하는 후보 3개 확인",
                  detail:
                    "배송비와 적립금을 반영한 실결제액 기준, 광고 상품 제외",
                  ms: 1500,
                },
              ],
              text: "예산 안에 들면서 금요일까지 도착하는 제품 세 가지예요. 더 중요하게 보시는 기준을 누르면 그에 맞춰 순서를 다시 정리해 드릴게요.",
              work: {
                kind: "shopping",
                given: { early: "{early}", cups: "{cups}" },
              },
            },
          },
        },
      chosen: {
        text: "**{name}** 모델로 진행할게요. 색상과 배송지, 결제 수단을 확인해 주세요. 아래 결제 버튼을 누르기 전까지는 주문되지 않아요.",
        work: { kind: "order", given: { goods: "{goods}", shop: "{shop}" } },
      },
      ordered: {
        steps: [
          { plan: "주문 접수 중", result: "{store} 주문 확정", ms: 1300 },
        ],
        text: "**{sum}**에 주문을 마쳤어요. {name} 상품은 토요일 전에 늦지 않게 {day}에 도착해요.",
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
        next: ["배송지를 다른 곳으로 바꿀 수 있어?"],
      },
      "배송지를 다른 곳으로 바꿀 수 있어?": {
        steps: [
          {
            plan: "판매처에 출고 상태 확인 중",
            result: "배송지 변경 가능",
            ms: 1300,
          },
        ],
        text: "네, 아직 상품 준비 전이라 바꿀 수 있어요. 어디로 보내면 될까요?",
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
        text: "변경했어요. 이제 **{address}** 주소로 발송되고, 도착일은 그대로 {day}이에요.",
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
