import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    sources: "문장과 출처 연결",
    sourcesNote: "문장을 누르면 근거가 된 원문 구절로 선이 이어집니다.",
    assumed: "추정해 작성한 문장",
    assumedNote:
      "근거가 없는 문장은 따로 표시하고 그렇게 작성한 이유를 함께 보여 줍니다.",
    flag: "직접 지정한 표시",
    change: "변경이 영향을 주는 범위",
    changeNote:
      "연관된 위치의 id를 변경이 시작되는 곳부터 순서대로 change에 넘깁니다.",
    opening: "카페는 여름 휴가철 2주 전인 6월 3일에 문을 엽니다.",
    seats: "좌석은 총 40석이며, 그중 16석은 테라스에 있습니다.",
    minutes: "현장 회의",
    minute: "12:40",
    openingBefore: "주방 설비만 제때 들어오면 ",
    openingWords: "휴가철 2주 전에는 오픈할 수 있어요",
    openingAfter: ". 그보다 앞당기긴 어렵고요.",
    plan: "평면도",
    page: "2페이지",
    seatsBefore: "실내 24석, ",
    seatsWords: "테라스 16석",
    seatsAfter: " 모두 어닝 아래 배치",
    hours: "영업시간은 오전 8시부터 오후 6시까지입니다.",
    hoursWhy:
      "영업시간에 대한 언급이 없어 운영 중인 다른 지점 기준을 따랐습니다.",
    confirm: "확정",
    permit: "테라스 영업 허가는 10월까지 유효합니다.",
    expired: "이전 자료",
    permitWhy: "지난주에 갱신된 허가증이 새로 들어왔습니다.",
    start: "공사는 5월 10일에 시작합니다.",
    kitchen: "주방 설비는 5월 24일에 반입됩니다.",
    open: "6월 3일에 문을 엽니다.",
    show: "영향 범위 보기",
    hide: "숨기기",
  },
} satisfies FurtherTexts<typeof import("../../demos/traced-text")>;
