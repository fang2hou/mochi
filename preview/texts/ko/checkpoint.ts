import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    withReturn: "되돌리기 버튼 포함",
    scene: "체크포인트로 되돌리기",
    sceneNote:
      "되돌리기를 누르면 확인 다이얼로그 없이 즉시 이전 시점으로 복원되며 실행 취소 버튼이 제공됩니다.",
    plain: "기본",
    long: "긴 이름",
    name: "부서별로 표를 나누기 전",
    longName:
      "전사 합계 기준이던 10월~12월 매출 표를 부서별 세부 내역으로 분리하기 전",
    returned: "부서별로 표를 나누기 전 상태로 되돌렸습니다",
    undo: "실행 취소",
    ask1: "10월부터 12월까지 매출을 표 하나로 정리해 주세요.",
    answer1:
      "월별 매출을 표로 정리했어요. 12월 매출이 가장 높았고 10월보다 14% 늘었어요.",
    ask2: "이제 부서별로 나눠서 보여 주세요.",
    answer2:
      "부서별 매출 내역이에요. 영업1팀이 전체 성장분의 절반 이상을 이끌었어요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/checkpoint")>;
