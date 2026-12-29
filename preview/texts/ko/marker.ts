import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    busy: "작업 중 상태",
    action: "액션 버튼 포함",
    notes: "아이콘 포함",
    notesNote:
      "양쪽의 메시지가 아닌 이벤트, 시각, 구간 구분을 스레드 안에 표시할 때 사용합니다.",
    busyNote:
      "진행 중인 구분선은 쉬머 효과를 보여 주며 스크린 리더에 상태 변화를 알립니다.",
    read: "파일 3개 읽음",
    joined: "김서연 님이 대화에 참여했습니다",
    working: "캘린더 확인 중",
    condensing: "지금까지의 대화 요약 중",
    stopped: "답변 생성 중단됨",
    again: "다시 시도",
    lines: "구분선과 시각 표시",
    unread: "읽지 않음",
    saved: "저장됨",
    scene: "대화 스레드 내 사용",
    question: "금요일 오후 2시에 비어 있는 회의실 있나요?",
    checking: "회의실 일정 확인 중",
    checked: "회의실 일정 확인 완료",
    answer:
      "대회의실은 예약되어 있지만 2층 회의실은 오후 2시부터 4시까지 비어 있어요.",
    tones: "톤 종류",
    moved: "회의가 목요일로 변경됨",
    limit: "오늘 남은 답변 3회",
    lost: "캘린더 연결이 끊김",
    summed: "지금까지의 대화를 요약함",
    checkpoint: "체크포인트",
    name: "부서별로 표를 나누기 전",
    returned: "부서별로 표를 나누기 전 상태로 되돌렸습니다",
    undo: "실행 취소",
    ask1: "10월부터 12월까지 매출을 표 하나로 정리해 주세요.",
    answer1:
      "월별 매출을 표로 정리했어요. 12월 매출이 가장 높았고 10월보다 14% 늘었어요.",
    ask2: "이제 부서별로 나눠서 보여 주세요.",
    answer2:
      "부서별 매출 내역이에요. 영업1팀이 전체 성장분의 절반 이상을 이끌었어요.",
    goBack: "체크포인트로 되돌리기",
    goBackNote:
      "되돌리기를 누르면 확인 다이얼로그 없이 즉시 이전 시점으로 복원되며 실행 취소 버튼이 제공됩니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/marker")>;
