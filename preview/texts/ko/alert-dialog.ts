import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    danger: "삭제 및 위험 동작",
    warning: "주의가 필요한 동작",
    locked: "처리 중 닫기 잠금",
    lockedNote:
      "작업이 끝날 때까지 버튼이 비활성화되며 다이얼로그도 닫히지 않고 유지됩니다.",
    confirm: "기본 확인",
    confirmNote:
      "실수로 실행하지 않도록 처음 포커스는 취소 버튼에 놓이며, 배경을 클릭해도 닫히지 않습니다.",
    end: "회의 종료",
    endTitle: "회의를 종료할까요?",
    endText: "녹음이 중지되고 지금까지의 내용으로 회의록을 생성합니다.",
    endIt: "종료",
    remove: "회의 삭제",
    removeTitle: "이 회의를 삭제할까요?",
    removeText: "녹음 파일과 회의록이 영구적으로 삭제되며 복구할 수 없습니다.",
    removeIt: "삭제",
    overwrite: "덮어쓰기",
    overwriteTitle: "다른 멤버가 수정한 내용을 덮어쓸까요?",
    overwriteText: "3분 전에 동료가 이 메모를 수정했습니다.",
    overwriteIt: "덮어쓰기",
    parts: "하위 컴포넌트 직접 조합",
    partsNote:
      "ConfirmDialog만으로 구성을 맞추기 어려울 때는 AlertDialog 하위 컴포넌트를 직접 조합해 작성합니다.",
    discard: "초안 삭제",
    discardTitle: "작성 중인 초안을 버릴까요?",
    discardText: "지금까지 작성한 메모는 저장되지 않고 사라집니다.",
    backToEdit: "계속 작성",
    discardIt: "버리기",
    strongDanger: "되돌릴 수 없는 중대한 작업",
    strongNote:
      '영향이 크고 되돌릴 수 없을 때만 emphasis="strong"을 사용하세요.',
    strongWarning: "중대한 경고",
    erase: "워크스페이스 삭제",
    eraseTitle: "워크스페이스를 삭제할까요?",
    eraseText:
      "구성원 42명 모두 접근할 수 없게 되고 모든 데이터가 영구 삭제됩니다.",
    typeName: "확인을 위해 ‘북극성 디자인’ 입력",
    workspace: "북극성 디자인",
    cancel: "취소",
    eraseIt: "영구 삭제",
    transfer: "전액 송금",
    transferTitle: "₩48,000,000을 송금할까요?",
    transferText: "즉시 입금되며 송금 후에는 취소할 수 없습니다.",
    transferIt: "송금",
  },
} satisfies FurtherTexts<typeof import("../../demos/alert-dialog")>;
