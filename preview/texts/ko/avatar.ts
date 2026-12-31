import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    faces: "기본 아바타",
    facesNote:
      "사진이 없을 때 표시됩니다. ID나 이름으로 정해지므로 같은 사람에게는 항상 같은 아바타가 표시됩니다.",
    choose: "선택 및 교체",
    byId: "ID로 결정",
    chosen: "직접 선택",
    own: "직접 만든 그림",
    failed: "이미지 불러오기 실패",
    tonesNote: "사진을 불러오지 못하면 기본 아바타를 표시합니다.",
    names: "이름 표시",
    namesNote:
      '주변에 이름이 없고 이름을 읽을 수 있어야 할 때는 variant="name"을 사용하세요.',
    image: "이미지",
    tones: "톤",
    sizes: "크기",
    sizesNote:
      "48px, 36px, 32px, 28px, 24px 다섯 가지 크기를 제공하며 같은 높이의 버튼과 모서리 둥글기가 같습니다.",
    scene: "아바타 그룹",
    sceneNote: "",
    review: "월간 리뷰",
    six: "참석자 6명",
    guests: "참석자",
    others: "외 3명",
    sato: "김서연",
    takahashi: "박지훈",
    nakamura: "이수빈",
    watanabe: "정우진",
  },
} satisfies FurtherTexts<typeof import("../../demos/avatar")>;
