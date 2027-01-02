import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inline: "인라인",
    dialog: "다이얼로그",
    dialogNote:
      'hotkey="k"를 설정하면 Mac에서는 ⌘K, 다른 환경에서는 Ctrl+K로 열립니다.',
    open: "명령 팔레트 열기",
    pages: "중첩 페이지",
    pagesNote:
      "page가 지정된 항목은 같은 이름의 CommandPage를 열며, 입력창이 비어 있을 때 Backspace나 Escape를 누르면 이전으로 돌아갑니다.",
    recent: "최근 사용",
    recentNote:
      "useRecentCommands는 최근에 선택한 항목을 브라우저의 지정된 키에 저장합니다.",
    async: "서버 검색",
    asyncNote:
      "shouldFilter={false}로 설정하면 서버에서 받은 결과를 그대로 보여 주며, loading을 전달하면 스켈레톤이 표시됩니다.",
    keywords: "키워드 검색",
    keywordsNote:
      "keywords도 함께 검색되며 대소문자, 악센트, 전각과 반각, 가나 종류를 구분하지 않고 입력 중인 한글 음절도 즉시 찾아냅니다.",
    goTo: "이동",
    calendar: "캘린더",
    members: "구성원",
    invoices: "청구서",
    create: "만들기",
    note: "새 노트",
    event: "새 일정",
    invite: "구성원 초대",
    settings: "설정",
    theme: "화면 모드 변경",
    light: "라이트",
    dark: "다크",
    auto: "시스템 설정",
    assign: "담당자 지정",
    people: ["김서연", "이도윤", "박지훈"],
    recentGroup: "최근 사용",
    all: "모든 명령",
    searchCustomers: "고객사 검색",
    customers: [
      "다온푸드",
      "한빛프린팅",
      "초록숲의원",
      "하늘길투어",
      "솔밭서가",
      "기림기계",
    ],
    cities: ["서울", "부산", "대구", "대전", "광주", "수원"],
    chosen: "마지막 실행",
    ran: "예제 명령을 실행했습니다",
    customer: "선택한 고객사",
    none: "아직 없음",
    keywordsHint: "‘세금계산서’로 검색해 보세요",
    keywordsOf: {
      members: ["팀원", "직원", "member"],
      invoices: ["결제", "세금계산서", "invoice"],
      theme: ["다크 모드", "테마", "theme"],
      calendar: ["일정", "날짜", "schedule"],
    },
  },
} satisfies FurtherTexts<typeof import("../../demos/command")>;
