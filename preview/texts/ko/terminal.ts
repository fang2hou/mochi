import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    scene: "실시간 출력",
    sceneNote:
      "새 줄이 들어오면 자동으로 따라 내려가며, 위로 스크롤하면 멈춥니다.",
    failed: "실패",
    done: "완료됨",
    doneNote:
      "실행이 끝난 명령은 한 줄로 접힙니다. 행을 클릭하면 전체 출력을 볼 수 있습니다.",
    running: "실행 중",
    again: "다시 재생",
    quiet: "출력 없음",
    importing: "12월 경비 내역을 회계 시스템에 반영하는 중",
    imported: "12월 경비 내역을 회계 시스템에 반영 완료",
    checked: "영수증 합계와 불러온 금액이 일치하지 않음",
    cleaned: "임시 파일 정리 완료",
  },
} satisfies FurtherTexts<typeof import("../../demos/terminal")>;
