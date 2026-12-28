import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    titled: "제목 포함",
    narrow: "좁은 컨테이너",
    again: "다시 표시",
    tones: "톤 종류",
    tonesNote:
      "톤에 맞는 아이콘이 자동으로 붙고 스크린 리더에도 중요도에 맞게 전달됩니다.",
    readOnly2: "읽기 전용 문서입니다",
    prices: "내일부터 새 요금제가 적용됩니다",
    drafted: "검토 대기 중인 초안이 있습니다",
    allSaved: "변경 사항이 모두 저장되었습니다",
    notSaved: "다른 세션에서 먼저 수정되어 변경 사항을 저장하지 못했습니다",
    payment: "결제 정보를 확인하지 못했습니다",
    withActions: "작업 버튼 포함",
    withActionsNote: "",
    offline: "오프라인 상태입니다",
    offlineText: "네트워크에 다시 연결되면 변경 사항이 자동으로 저장됩니다.",
    close: "닫기",
    reconnect: "재연결",
    scene: "버전 충돌",
    minutes: "회의록",
    latest: "최신본 불러오기",
    keep: "현재 내용 유지",
    elsewhere: "다른 탭에서 수정됨",
    agreed:
      "3월 10일에 정식 출시하고 2월 중 고객 설명회를 두 차례 열기로 확정했습니다.",
    strengths: "강조 수준",
    strengthsNote:
      "기본은 quiet를 쓰고, strong은 작업을 막는 오류처럼 놓치면 안 되는 안내 하나에만 씁니다.",
    strongTones: "strong 톤 종류",
    closable: "닫기 버튼 포함",
    flush: "상단 전체 너비",
    flushNote:
      "페이지 전체에 관한 안내를 양쪽 끝까지 빈틈없이 채워 보여줄 때 씁니다.",
    banner: "오류 배너",
    usage: "사용량 정보를 불러오지 못했습니다",
    exported: "내보내기 실패",
    exportedNote:
      "무엇이 실패했는지 분명히 알리고 바로 복구할 수 있는 동작을 함께 제공합니다.",
    retry: "다시 시도",
    failed: "회의록을 내보내지 못했습니다",
    failedNote: "네트워크 연결을 확인한 뒤 다시 시도해 주세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/notice")>;
