import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    app: "원하는 요소에 연결",
    appNote:
      "코드에서 원하는 요소를 기준으로 직접 열 수 있으며, Esc를 누르면 닫히고 원래 자리로 포커스가 돌아갑니다.",
    draft: "폼 입력",
    draftNote:
      "바깥을 클릭해도 닫히지 않아 작성 중이던 내용이 사라지지 않습니다.",
    menu: "메뉴에서 열기",
    menuNote:
      "메뉴 항목에서 열면 메뉴 트리거로 돌아가지 않고 팝오버 안으로 바로 포커스가 이동합니다.",
    text: "텍스트 선택",
    textNote: "텍스트를 드래그하면 선택 영역 바로 위에 팝오버가 자리 잡습니다.",
    remove: "회의 삭제",
    removeTitle: "이 회의를 삭제할까요?",
    which: "3월 정기 회의",
    cancel: "취소",
    removeIt: "삭제",
    saveTemplate: "템플릿으로 저장",
    templateName: "템플릿 이름",
    weekly: "주간 정기 회의",
    giveUp: "취소",
    save: "저장",
    actions: "작업",
    addComment: "댓글 달기",
    comment: "댓글",
    commentText: "메뉴가 닫히면 포커스가 바로 이곳으로 옵니다.",
    passage:
      "40명 규모 1년 계약 기준으로 견적서를 다시 작성할 예정입니다. 도입은 4월 둘째 주에 시작하며 첫 2주는 영업팀부터 먼저 전환합니다. 여기에서 아무 문구나 드래그해 서식 도구 모음을 사용해 보세요.",
    chosen: "선택한 텍스트",
    bold: "굵게",
    marker: "형광펜",
  },
} satisfies FurtherTexts<typeof import("../../demos/anchored-popover")>;
