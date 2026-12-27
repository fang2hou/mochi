import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    label: "배지 문구 변경",
    labelNote:
      "기본 실패 레이블 대신 다른 문구를 보여 주려면 badge prop을 전달하세요.",
    usage: "사용량 정보를 불러오지 못했습니다",
    offline: "오프라인",
    kept: "수정한 내용은 이 기기에 보관되며 온라인으로 전환되면 자동으로 동기화됩니다",
    scene: "내보내기 실패",
    sceneNote:
      "무엇이 실패했는지 분명히 알리고 바로 복구할 수 있는 동작을 함께 제공합니다.",
    retry: "다시 시도",
    failed:
      "회의록을 내보내지 못했습니다. 네트워크 연결을 확인한 뒤 다시 시도해 주세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-banner")>;
