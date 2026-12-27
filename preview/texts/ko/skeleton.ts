import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    preparing: "예정",
    ready: "확정",
    shape: "모양",
    scene: "목록 로딩",
    sceneNote:
      "실제 들어올 행과 컨트롤 크기에 맞춰 스켈레톤 길이를 잡아 두면 데이터가 채워질 때 레이아웃 밀림이 없습니다.",
    show: "실제 내용 보기",
    back: "로딩 상태로 전환",
    compare: "겹쳐서 비교",
    first: "V2 출시 킥오프",
    second: "월간 실적 리뷰",
    third: "3분기 인력 운영 회의",
    sato: "김서연",
    takahashi: "박지훈",
    nakamura: "이수빈",
  },
} satisfies FurtherTexts<typeof import("../../demos/skeleton")>;
