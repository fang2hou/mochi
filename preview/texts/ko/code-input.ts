import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    four: "4자리",
    letters: "영문과 숫자",
    check: "인증번호 확인",
    checkNote:
      "482913이나 다른 번호를 입력해 볼 수 있으며, 오류가 난 뒤 다음 숫자를 입력하면 새 번호로 시작합니다.",
    app: "인증 앱",
    appNote:
      'source="authenticator"로 설정하면 비밀번호 관리자가 인증번호를 자동 입력할 수 있으며, 기본값에서는 이 입력란에 나타나지 않습니다.',
    paste: "붙여넣기 버튼 포함",
    pasteNote:
      'pasteButton을 설정하면 입력칸 뒤의 버튼으로 복사한 인증번호를 붙여넣을 수 있으며, source="authenticator"로 설정하더라도 비밀번호 관리자가 나타나지 않습니다.',
    appHint: "인증 앱에 표시된 6자리 인증번호를 입력해 주세요",
    label: "인증번호",
    sent: "minji@example.com으로 보냈습니다",
    wrong: "인증번호가 올바르지 않습니다",
    right: "이메일 주소가 확인되었습니다",
    hidden: "입력값 가리기",
    pin: "PIN",
    disabled: "비활성화",
    seat: "예약 번호",
    again: "다시 시작",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-input")>;
