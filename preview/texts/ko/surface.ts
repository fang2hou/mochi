import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "커스텀 레이아웃에 테마 배경과 둥근 모서리를 적용할 때 Surface를 사용합니다.",
    scroll: "스크롤 영역 결합",
    body: "역에서 도보 5분 거리에 있는 구민회관에서 오후 1시부터 4시까지 모입니다. 앞치마와 수건을 챙겨 오세요. 비가 와도 예정대로 진행하며, 참석이 어려우면 전날까지 주최자에게 알려 주세요.",
    tones: "톤",
    tonesNote:
      "안에 ScrollArea를 넣으면 상하단 페이드 마스크가 서피스 배경색에 자동으로 맞춰집니다.",
    outline: "테두리 표시",
    radius: "모서리 둥글기",
    side: "영역별 테마 분리",
    sideNote:
      "light나 dark 클래스를 지정하면 해당 서피스에만 테마를 따로 적용할 수 있으며, 안에서 여는 메뉴도 같은 테마를 따릅니다.",
    party: "팀 떡메치기 모임",
    joined: "참석",
    people: ["김서연", "박지훈", "이수빈"],
    you: "나",
    answer: "참석 여부",
    yes: "참석",
    maybe: "미정",
    no: "불참",
    note: "주최자에게 남길 메모",
    bring: "앞치마 챙기기",
    remind: "하루 전에 알림 받기",
    rice: "인분",
    pin: "고정",
    send: "답변 보내기",
    more: "더보기",
    calendar: "캘린더에 추가",
    copy: "초대 링크 복사",
    leave: "초대 거절",
  },
} satisfies FurtherTexts<typeof import("../../demos/surface")>;
