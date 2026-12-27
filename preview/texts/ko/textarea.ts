import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    memo: "다음 달 정식 오픈을 희망하고 계십니다.\n견적서는 두 가지 안으로 보내드리고 유지보수 비용은 별도 항목으로 분리할게요.\n다음 주 회의에는 개발팀도 같이 참석하기로 했습니다.",
    grows: "자동 높이 조절",
    growsNote:
      "입력한 내용에 맞춰 maxRows까지 줄 수가 늘어나고, 그 이후에는 스크롤됩니다.",
    fromOne: "한 줄에서 시작",
    note: "메모",
    notePlaceholder: "메모를 남겨 보세요",
    short: "짧은 메시지",
    oneLine: "한 줄 높이로 시작해 내용을 입력할수록 아래로 늘어납니다.",
    minutes: "회의록",
    invalid: "입력 오류",
    reason: "사유",
    undecided: "미정",
    readOnly: "읽기 전용",
    lastNotes: "지난 메모",
    disabled: "비활성화",
    locked: "회의가 끝나면 입력할 수 있습니다.",
    scene: "댓글 입력창",
    sceneNote: "⌘ + Enter를 누르면 바로 등록됩니다.",
    comment: "댓글",
    write: "댓글을 남겨 보세요",
    send: "등록",
    none: "아직 남겨진 댓글이 없습니다",
    left: (count) => `${count}자 남음`,
  },
} satisfies FurtherTexts<typeof import("../../demos/textarea")>;
