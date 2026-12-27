import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "하루 출장 일정",
    basicNote:
      "각 일정의 길이가 실제 소요 시간에 비례합니다. 시작과 끝 시각만 넘기면 사이 간격은 알아서 계산됩니다.",
    tight: "환승 시간이 촉박할 때",
    tightNote:
      "일정 사이 간격이 tightMinutes보다 짧으면 연결선이 가늘어지고 다음 일정의 warning이 표시됩니다.",
    choose: "제자리에서 열차 변경",
    chooseNote:
      "일정의 children은 바로 아래에 펼쳐집니다. 시각이 바뀌어도 id를 유지하면 새 위치로 이동합니다.",
    nights: "숙박이 낀 이틀 일정",
    nightsNote: "opens를 쓰면 숙박 일정이 자정을 넘어 다음 날까지 이어집니다.",
    day: "1월 20일 수요일",
    nextDay: "1월 21일 목요일",
    out: "부산행 열차",
    outNote: "가온 122",
    lateNote: "가온 126",
    ride: "지하철로 해담식품 이동",
    meeting: "해담식품 미팅",
    home: "서울행 열차",
    homeNote: "가온 175",
    flight: "인천행 항공편",
    flightNote: "나래항공 208편, 제1터미널",
    connection: "삿포로행 항공편",
    connectionNote: "나래항공 31편, 제2터미널",
    warning: "제2터미널로 이동하는 데만 15분 걸립니다.",
    other: "다음 항공편 보기",
    trains: "부산행 열차",
    earlier: "30분 일찍",
    later: "30분 늦게",
    same: "요금 동일",
    price: "₩59,000",
    hotel: "해빛 호텔",
    hotelNote: "조식 포함",
    hotelPrice: "₩165,000",
    checkout: "체크아웃",
  },
} satisfies FurtherTexts<typeof import("../../demos/trip-timeline")>;
