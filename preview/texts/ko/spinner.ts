import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    sizes: "크기",
    leading: "텍스트와 함께",
    form: "기본",
    formNote:
      "주변 텍스트 색상을 그대로 물려받아 버튼, 배지, 입력 필드 어디에든 자연스럽게 어우러집니다.",
    enlarged: "큰 크기",
    button: "버튼",
    badge: "배지",
    field: "입력 필드",
    refresh: "상태 새로고침",
    checking: "확인하는 중",
    sending: "전송하는 중",
    syncing: "동기화 중",
    address: "우편번호",
    addressValue: "06164",
    addressNote: "주소 조회 중",
    loading: "불러오는 중",
    scene: "조회 중 화면",
    sceneNote:
      "불러오는 동안 결과 영역 높이를 고정해 두면 완료 후에도 레이아웃 밀림이 없습니다.",
    contracts: "계약서",
    search: "다시 검색",
    searching: "계약서 검색 중",
    searchingText: "최근 3년간 체결된 계약서를 찾고 있습니다…",
    none: "일치하는 계약서 없음",
    noneText: "다른 고객사 이름이나 연도로 검색해 보세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/spinner")>;
