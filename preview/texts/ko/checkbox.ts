import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    checked: "선택됨",
    mixed: "일부 선택됨",
    withDescription: "보조 설명 포함",
    disabledText: "레이블과 함께 비활성화",
    statesNote: "",
    invalid: "선택 오류",
    disabled: "비활성화",
    choose: "선택",
    all: "전체 선택",
    agree: "동의",
    withText: "레이블 포함",
    withTextNote: "체크박스뿐 아니라 레이블을 클릭해도 선택 상태가 바뀝니다.",
    before: "회의 시작 전 알림 받기",
    beforeNote: "시작 10분 전에 이메일과 앱 알림으로 알려 드립니다",
    others: "참석자 전원에게도 미리 알림 보내기",
    keep: "녹음 파일 보관",
    scene: "전체 선택",
    sceneNote:
      "맨 위 체크박스로 하위 항목을 한꺼번에 켜거나 끌 수 있으며, 일부만 선택되면 일부 선택 상태로 표시됩니다.",
    contents: "전체 선택",
    points: "핵심 요약",
    page1: "1페이지",
    decisions: "결정 사항과 후속 할 일",
    page2: "2페이지",
    transcript: "전체 대화 기록",
    page24: "24페이지",
  },
} satisfies FurtherTexts<typeof import("../../demos/checkbox")>;
