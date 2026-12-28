import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    sizes: "크기",
    sizesNote:
      "itemWidth는 항목의 최소 너비를 지정해 공간에 맞춰 나란히 배치하며, peek은 다음 항목이 보이는 너비를 조절합니다.",
    count: "숫자 표시",
    countNote:
      "항목이 많아 점으로 표시하기 어려울 때는 CarouselCount로 현재 위치를 숫자로 나타냅니다.",
    controlled: "외부 제어",
    controlledNote:
      "index와 onIndexChange를 사용해 썸네일이나 탭과 연동합니다.",
    single: "한 번에 하나씩",
    singleNote: "peek={0}으로 설정하면 항목 하나가 전체 너비를 채웁니다.",
    few: "한 화면에 모두 들어갈 때",
    fewNote:
      "더 이상 스크롤할 내용이 없으면 이동 버튼과 점이 자동으로 사라집니다.",
    label: "회의실",
    rooms: ["한강", "남산", "소나무", "마루", "가온", "하늘"],
    floors: ["2층", "2층", "3층", "3층", "5층", "6층"],
    steps: ["워크스페이스 만들기", "팀원 초대", "첫 주 일정 계획"],
    stepTexts: [
      "팀원들이 바로 알아볼 수 있는 이름을 지정하세요.",
      "초대 링크를 보내거나 이메일로 동료를 추가하세요.",
      "예정된 회의를 캘린더에 먼저 등록하세요.",
    ],
    stepsLabel: "시작하기",
    quotes: [
      "주간 보고서 작성이 이제 10분이면 끝납니다.",
      "누가 담당인지 누구나 한눈에 확인할 수 있어요.",
      "파일을 주고받느라 시간을 쓰지 않게 됐습니다.",
    ],
    people: ["김서연", "이준호", "박지민"],
    teams: ["운영 총괄", "고객지원 리드", "디자이너"],
    quotesLabel: "고객 후기",
    thumbs: "썸네일",
    gallery: "리넨 셔츠",
    views: ["정면", "칼라", "소매", "밑단"],
  },
} satisfies FurtherTexts<typeof import("../../demos/carousel")>;
