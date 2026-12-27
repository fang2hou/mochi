import type { FurtherTexts } from "../../src/define-texts";

export default {
  tripTexts: {
    title: "출장 예약",
    note: "열차와 숙소, 이틀간의 고객사 방문을 하나의 흐름으로 묶습니다. 한 곳을 바꾸면 나머지도 알아서 맞춰집니다.",
    ask: "다음 주 수요일부터 목요일까지 부산 해담식품에 다녀와야 해요. 수요일 오후 1시에 미팅이 있고 목요일 오전 10시에 물류창고 투어가 있습니다. 숙소는 18만 원 이하로 잡아 주시고, 10시 전 열차는 피해 주세요.",
    currency: "KRW",
    sign: "₩",
    prices: {
      o1: 54000,
      o2: 59000,
      o3: 59000,
      b1: 56000,
      b2: 59000,
      b3: 51000,
      e1: 64000,
      e2: 59000,
      e3: 51000,
      h1: 165000,
      h2: 178000,
      h3: 130000,
    },
    fare: 1600,
    places: { home: "서울", away: "부산" },
    stops: {
      out: "부산행 열차",
      toCustomer: "지하철로 해담식품 이동",
      meeting: "해담식품 미팅",
      toHotel: "지하철로 숙소 이동",
      hotel: "숙소",
      night: "체크아웃",
      toTour: "지하철로 해담식품 이동",
      tour: "물류창고 투어",
      toStation: "지하철로 부산역 이동",
      back: "서울행 열차",
    },
    trains: {
      o1: "가온 118",
      o2: "가온 122",
      o3: "가온 126",
      b1: "가온 157",
      b2: "가온 163",
      b3: "가온 169",
      e1: "가온 171",
      e2: "가온 175",
      e3: "가온 179",
    },
    hotels: {
      h1: { name: "해빛 호텔", note: "조식 포함" },
      h2: { name: "호텔 서정", note: "조식 포함" },
      h3: { name: "스테이 나루", note: "조식 불포함" },
    },
    fromCustomer: (time) => `고객사에서 ${time}`,
    arrives: (time) => `${time} 도착`,
    earlier: (time) => `${time} 일찍`,
    later: (time) => `${time} 늦게`,
    samePrice: "요금 동일",
    soldOut: "매진",
    chooseOut: "부산행 열차",
    chooseHotel: "숙소",
    chooseBack: "서울행 열차",
    tight: "조금만 지연돼도 미팅에 늦을 수 있습니다.",
    takeTrain: (time) => `${time} 열차로 변경`,
    total: "합계",
    until: (rides) =>
      `1월 18일 월요일 18:00까지 무료 취소 가능. 합계에는 현장에서 결제하는 지하철 요금 ${rides}도 포함되어 있습니다.`,
    book: (sum) => `${sum}에 열차와 숙소 예약하기`,
    gone: (hotel) => `${hotel}의 마지막 객실이 방금 마감되었습니다`,
    goneNote:
      "열차까지 포함해 아직 아무것도 예약되지 않았습니다. 조건이 가장 비슷한 다음 숙소를 확인해 보세요.",
    take: (hotel) => `${hotel} 선택`,
    change: (refund) => `숙소 취소 및 열차 변경 (${refund} 환불)`,
    changeNote:
      "숙소는 수수료 없이 취소하고 귀경 승차권을 수요일 저녁으로 옮깁니다.",
    changed: "변경 완료",
    booked: "예약 완료",
    train: "열차",
    seat: "좌석",
    seats: { out: "4호차 12A", back: "6호차 7D" },
    nights: "1박, 1명",
    numbers: {
      out: "GO-48C7Q2",
      back: "GO-51F3KD",
      hotels: { h1: "HB-20714", h2: "SJ-31852", h3: "NR-40967" },
      changed: "GO-60B8MX",
    },
    toCalendar: "캘린더에 추가",
    inCalendar: "캘린더에 추가됨",
    scripts: {
      "다음 주 수요일부터 목요일까지 부산 해담식품에 다녀와야 해요. 수요일 오후 1시에 미팅이 있고 목요일 오전 10시에 물류창고 투어가 있습니다. 숙소는 18만 원 이하로 잡아 주시고, 10시 전 열차는 피해 주세요.":
        {
          steps: [
            {
              plan: "이틀치 열차 시간표 비교 중",
              result: "열차 23편 비교 완료",
              ms: 1900,
            },
            {
              plan: "18만 원 이하 숙소 찾는 중",
              result: "조건에 맞는 숙소 3곳 확인",
              detail: "세 곳 모두 무료 취소가 가능합니다.",
              ms: 1700,
            },
            {
              plan: "중간 이동 경로 맞추는 중",
              result: "이동 구간 5개 연결 완료",
              ms: 1300,
            },
          ],
          text: "이틀 일정을 하나로 맞췄습니다. 다만 10시 이후 열차를 타면 미팅 가는 길이 조금 빠듯해요. 열차와 숙소는 일정표 안에서 바로 바꿀 수 있습니다.",
          work: { kind: "trip" },
        },
      booked: {
        steps: [
          {
            plan: "승차권 발권 및 예약 확정 중",
            result: "승차권과 숙소 예약 완료",
            ms: 1200,
          },
        ],
        text: "총 **{sum}** 결제 및 예약이 완료되었습니다. 승차권과 숙소 예약 내역입니다.",
        work: {
          kind: "bookings",
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
        next: [
          "물류창고 투어가 취소됐어요. 수요일 저녁에 바로 올라오고 싶습니다.",
        ],
      },
      "물류창고 투어가 취소됐어요. 수요일 저녁에 바로 올라오고 싶습니다.": {
        steps: [
          {
            plan: "예약 취소 및 변경 조건 확인 중",
            result: "숙소 무료 취소 및 귀경 열차 변경 가능",
            ms: 1500,
          },
        ],
        text: "추가 수수료 없이 변경할 수 있습니다. 숙박을 빼면 일정이 이렇게 바뀝니다.",
        work: {
          kind: "trip",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
        },
      },
      changed: {
        steps: [
          { plan: "예약 변경 처리 중", result: "예약 변경 완료", ms: 1400 },
        ],
        text: "변경했습니다. 숙소는 취소되었고 **{refund}** 전액이 영업일 5일 안에 카드로 환불됩니다. 수요일 {home}에 서울에 도착합니다.",
        work: {
          kind: "bookings",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/trip-texts")>;
