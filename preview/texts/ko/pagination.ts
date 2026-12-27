import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    few: "적은 페이지 수",
    sizes: "크기",
    short: "간략 표시",
    shortNote:
      'form="short"를 지정하면 현재 페이지와 전체 페이지 수만 표시합니다.',
    narrow: "좁은 영역에서의 자동 전환",
    narrowNote:
      '기본값인 form="auto"에서는 번호가 다 들어가지 않을 때 자동으로 간략 표시로 전환됩니다.',
    links: "링크형 페이지 번호",
    linksNote:
      "link를 전달하면 각 번호를 링크로 렌더링하여 페이지마다 고유 주소를 부여하고 새 탭에서 열 수 있습니다.",
    siblings: "주변 페이지 표시 개수",
  },
} satisfies FurtherTexts<typeof import("../../demos/pagination")>;
