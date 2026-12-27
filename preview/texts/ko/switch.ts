import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    sizeTitle: "크기",
    readOnly: "읽기 전용",
    withText: "레이블 포함",
    sizes: "크기와 상태",
    sizesNote: "",
    notices: "알림",
    disabled: "비활성화",
    scene: "회의 설정",
    transcript: "실시간 자막 기록",
    transcriptNote: "회의 대화를 실시간으로 텍스트로 옮깁니다",
    mail: "이메일 요약 발송",
    mailNote: "회의가 끝나면 핵심 정리 내용을 이메일로 보냅니다",
    share: "외부 공유 허용",
    shareNote: "관리자가 허용한 뒤에 켤 수 있습니다",
  },
} satisfies FurtherTexts<typeof import("../../demos/switch")>;
