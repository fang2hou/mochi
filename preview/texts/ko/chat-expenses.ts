import type { FurtherTexts } from "../../src/define-texts";

export default {
  expenseTexts: {
    title: "경비 청구",
    note: "사진 6장으로 경비 청구서를 완성합니다. 에이전트가 판단하기 어려운 항목만 직접 결정하면 됩니다.",
    ask: "부산 출장 영수증인데 경비 청구 좀 정리해 줄래요?",
    currency: "KRW",
    sign: "₩",
    labels: {
      shop: "가맹점",
      date: "일자",
      category: "분류",
      amount: "금액",
      claim: "청구 여부",
    },
    total: "합계",
    claimed: "포함",
    leftOut: "제외",
    notIncluded: "제외됨",
    receiptOf: (shop) => `${shop} 영수증`,
    overview: "청구 내역 보기",
    receipts: [
      {
        id: "train",
        shape: "sheet",
        heading: "승차권 영수증",
        shop: "한빛철도",
        place: "서울에서 부산 왕복",
        printed: "2026년 12월 16일",
        time: "오전 7:05",
        lines: [
          ["가는 편, 12월 16일", 56000],
          ["오는 편, 12월 17일", 56000],
        ],
        foot: "이용해 주셔서 감사합니다.",
        date: "12월 16일",
        category: "교통비",
        amount: 112000,
      },
      {
        id: "hotel",
        shape: "sheet",
        heading: "숙박 명세서",
        shop: "호텔 해온",
        place: "부산 해운대구",
        printed: "2026년 12월 17일",
        time: "오전 9:12",
        lines: [
          ["객실료 1박", 150000],
          ["부가세", 15000],
        ],
        foot: "다음에 또 뵙기를 바랍니다.",
        date: "12월 17일",
        category: "숙박비",
        amount: 165000,
        asks: {
          amount: {
            flag: "한도 초과",
            why: "부산 숙박 한도는 1박당 150,000원이라 15,000원 초과되었습니다.",
            readings: [
              { value: "150000", note: "한도 금액만 청구" },
              { value: "165000", note: "전액 청구 후 승인자 판단" },
            ],
          },
        },
      },
      {
        id: "taxi",
        shape: "slip",
        heading: "택시 영수증",
        shop: "파랑택시",
        place: "차량 418호",
        printed: "2026. 12. 16.",
        time: "오후 6:42",
        lines: [["택시 요금", 14800]],
        foot: "편안한 저녁 되세요.",
        date: "12월 16일",
        category: "교통비",
        amount: 14800,
      },
      {
        id: "app",
        shape: "sheet",
        heading: "탑승 내역 확인서",
        shop: "파랑택시",
        place: "앱 호출",
        printed: "2026년 12월 16일",
        time: "오후 6:42",
        lines: [["택시 요금", 14800]],
        foot: "법인카드로 결제되었습니다.",
        date: "12월 16일",
        category: "교통비",
        amount: 14800,
        asks: {
          claim: {
            flag: "중복",
            why: "파랑택시 종이 영수증과 탑승 시각 및 요금이 같은 건입니다.",
            readings: [
              { value: "제외", note: "종이 영수증만 유지" },
              { value: "포함", note: "별도로 두 번 탑승함" },
            ],
          },
        },
      },
      {
        id: "lunch",
        shape: "slip",
        heading: "영수증",
        shop: "온담식당",
        place: "부산 중구 중앙대로",
        printed: "2026. 12. 17.",
        time: "오후 12:38",
        lines: [
          ["점심 정식 2인", 30000],
          ["커피 2잔", 8000],
        ],
        printedTotal: 33000,
        paid: ["신용카드", 38000],
        foot: "감사합니다.",
        date: "12월 17일",
        category: "접대비",
        amount: 38000,
        asks: {
          category: {
            why: "2인 식사이며 직전 일정에 고객사 미팅이 등록되어 있습니다.",
            readings: [
              { value: "접대비", note: "김서연 대리와 식사" },
              { value: "출장 식비", note: "동료와 식사" },
            ],
          },
          amount: {
            flag: "불일치",
            why: "영수증의 합계란과 카드 결제 금액이 일치하지 않습니다. 항목 합계는 카드 결제 금액과 같은 38,000원입니다.",
            readings: [
              { value: "38000", note: "카드 결제액 (항목과 일치)", fits: true },
              { value: "33000", note: "영수증 합계란" },
            ],
          },
        },
      },
      {
        id: "locker",
        shape: "slip",
        heading: "보관함 영수증",
        shop: "나래보관함",
        place: "맞이방",
        printed: "2026. 12. 17.",
        time: "오전 8:20",
        lines: [["대형 보관함 1일", 5000]],
        foot: "물품을 찾을 때까지 보관해 주세요.",
        date: "12월 17일",
        category: "기타",
        amount: 5000,
      },
    ],
    sum: "합계",
    handIn: (sum) => `${sum} 청구하기`,
    handInNote: "박지훈 팀장에게 승인 요청이 전달됩니다.",
    handedIn: "청구 완료",
    scripts: {
      "부산 출장 영수증인데 경비 청구 좀 정리해 줄래요?": {
        sends: [
          { name: "IMG_2208.jpg", bytes: 2310000 },
          { name: "IMG_2209.jpg", bytes: 1980000 },
          { name: "IMG_2210.jpg", bytes: 2140000 },
          { name: "ride-receipt.pdf", bytes: 86000 },
          { name: "IMG_2212.jpg", bytes: 2270000 },
          { name: "IMG_2214.jpg", bytes: 1640000 },
        ],
        steps: [
          {
            plan: "영수증 6장 읽는 중",
            result: "영수증 6장 중 5장 인식 완료",
            detail:
              "IMG_2214.jpg 파일은 영수증 윗부분만 찍혀 있어 합계 금액이 빠졌습니다.",
            ms: 2600,
            failed: true,
          },
          {
            plan: "출장 일정 및 법인카드 내역과 대조하는 중",
            result: "출장 일정 및 법인카드 내역과 대조 완료",
            ms: 1500,
          },
        ],
        text: "영수증 5장은 정리했습니다. **IMG_2214.jpg** 파일은 영수증 아랫부분이 잘려서 합계 금액이 없어요. 전체가 다 나온 사진을 보내 주시겠어요, 아니면 이번 청구에서 뺄까요?",
        next: ["전체가 나온 사진이에요", "그 영수증은 빼 주세요"],
      },
      "전체가 나온 사진이에요": {
        sends: [{ name: "IMG_2231.jpg", bytes: 2050000 }],
        steps: [
          {
            plan: "새로 올린 사진 읽는 중",
            result: "새로 올린 사진 인식 완료",
            ms: 1300,
          },
          {
            plan: "출장 경비 규정에 맞는지 확인하는 중",
            result: "출장 경비 규정 확인 완료",
            ms: 1400,
          },
        ],
        text: "이제 전체가 다 나왔습니다. 역 물품보관함 영수증이네요. 6장 모두 입력했고, 확인해 주셔야 할 항목이 네 가지 있습니다.",
        work: { kind: "expenses" },
      },
      "그 영수증은 빼 주세요": {
        steps: [
          {
            plan: "출장 경비 규정에 맞는지 확인하는 중",
            result: "출장 경비 규정 확인 완료",
            ms: 1400,
          },
        ],
        text: "그 영수증은 제외했습니다. 나머지 5장은 모두 입력했고, 확인해 주셔야 할 항목이 네 가지 있습니다.",
        work: { kind: "expenses", without: ["locker"] },
      },
      submitted: {
        steps: [
          {
            plan: "경비 청구서 제출하는 중",
            result: "경비 청구서 제출 완료",
            ms: 1300,
          },
        ],
        text: "총 **{sum}** 경비 청구서를 박지훈 팀장에게 보냈습니다. 보통 영업일 기준 이틀 안에 승인되며 다음 급여일에 함께 입금됩니다.",
        next: ["택시는 개인 용무였으니 빼 주세요"],
      },
      "택시는 개인 용무였으니 빼 주세요": {
        text: "알겠습니다. 아직 박지훈 팀장이 열람하기 전이라 기존 청구를 회수하고 택시비를 뺀 금액으로 다시 올리면 됩니다.",
        approval: {
          request: "기존 청구를 회수하고 택시비를 제외해 다시 제출할까요?",
          facts: [
            ["회수 금액", "{sum}"],
            ["재청구 금액", "{withoutTaxi}"],
            ["승인자", "박지훈 팀장"],
          ],
          allow: "{withoutTaxi} 다시 청구",
          refuse: "그대로 두기",
          allowed: "재청구 완료",
          refused: "변경 없음",
          then: {
            steps: [
              {
                plan: "청구서 다시 제출하는 중",
                result: "청구서 교체 완료",
                ms: 1300,
              },
            ],
            text: "처리했습니다. 이제 박지훈 팀장에게는 새로 올린 **{withoutTaxi}** 청구 건만 표시됩니다.",
          },
          instead: {
            text: "네, 기존 **{sum}** 청구 건을 그대로 유지하겠습니다.",
          },
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/expense-texts")>;
