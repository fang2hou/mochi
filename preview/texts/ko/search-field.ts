import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    withText: "검색어가 입력된 상태",
    sizes: "크기",
    sizesNote: "",
    quarter: "분기",
    disabled: "비활성화",
    scene: "목록 실시간 필터링",
    sceneNote: "Esc를 누르면 입력한 검색어가 바로 지워집니다.",
    search: "멤버 검색",
    byName: "이름으로 검색",
    none: "일치하는 멤버가 없습니다",
    person1: "김서연",
    person2: "박지훈",
    person3: "이수빈",
    person4: "정우진",
    person5: "최유진",
    person6: "한동현",
  },
} satisfies FurtherTexts<typeof import("../../demos/search-field")>;
