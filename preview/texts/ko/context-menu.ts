import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    radio: "라디오 항목",
    sort: "정렬 기준",
    byName: "이름순",
    byDate: "날짜순",
    area: "기본",
    areaNote:
      "마우스 오른쪽 버튼을 클릭하거나 터치 화면에서 길게 눌러 메뉴를 엽니다.",
    here: "여기를 우클릭하세요",
    copy: "복사",
    copyLink: "링크 복사",
    edit: "편집",
    scene: "파일 목록",
    sceneNote: "",
    file1: "출시 킥오프 회의록",
    file2: "2분기 로드맵",
    file3: "고객 인터뷰 정리",
    actionsOf: (title) => `${title} 작업`,
    rename: "이름 변경",
    duplicate: "복제",
    move: "이동",
    meetings: "회의록",
    planning: "기획",
    research: "리서치",
    pin: "상단에 고정",
    remove: "삭제",
  },
} satisfies FurtherTexts<typeof import("../../demos/context-menu")>;
