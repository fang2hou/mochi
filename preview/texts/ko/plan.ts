import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "시작 전",
    basicNote:
      "진행할 작업을 미리 목록으로 보여 주며, 헤더를 클릭하면 접힙니다.",
    stuck: "보류됨",
    finished: "완료됨",
    finishedNote:
      "defaultOpen={false}를 전달하면 사용자가 펼치기 전까지 진행률 요약 줄만 표시합니다.",
    named: "제목 지정",
    scene: "단계별 실행",
    again: "다시 재생",
    title: "신규 입사자 온보딩",
    check: "신규 입사자 3명 부서 배치 확정",
    order: "총무팀에 노트북과 사원증 신청",
    account: "사내 시스템 계정 생성",
    mail: "첫날 환영 메일 초안 작성",
    tell: "각 팀장에게 첫날 일정 공유",
    missing:
      "인사팀에서 한 분의 사번을 아직 발급하는 중이에요. 사번이 나오는 대로 계정 생성을 마무리할게요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/plan")>;
