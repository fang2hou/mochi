import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    long: "긴 경로",
    longNote:
      "화면에 다 들어가지 않는 중간 단계는 메뉴로 접히며 클릭해 전체 경로를 확인할 수 있습니다.",
    narrow: "긴 페이지 이름",
    narrowNote:
      "마지막 단계의 이름이 가장 나중에 줄어들며 마우스를 올리면 전체 이름이 보입니다.",
    withIcon: "아이콘 포함",
    asLink: "라우터 연동",
    asLinkNote: "라우터의 링크 컴포넌트를 render 에 전달합니다.",
    home: "홈",
    documents: "문서",
    sales: "영업팀",
    year: "2026년",
    customers: "고객사",
    fair: "가을 박람회",
    quote: "부스 시공 견적서",
    longQuote: "부스 시공 견적서 2차안 조명 및 바닥 공사 포함",
    settings: "설정",
    members: "구성원",
  },
} satisfies FurtherTexts<typeof import("../../demos/breadcrumb")>;
