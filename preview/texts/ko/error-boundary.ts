import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    card: "카드 안",
    dialog: "다이얼로그 안",
    words: "안내 문구 지정",
    dialogNote:
      "다이얼로그 안 콘텐츠에서 오류가 나면 토스트를 띄우며 닫히고, 다음에 다시 열 때 재시도합니다.",
    message: "이용 내역을 불러올 수 없습니다",
    again: "새로고침",
    kept: "영역 단위 복구",
    keptNote:
      "바운더리 안에서 오류가 나도 나머지 화면은 그대로 동작하며, 다시 시도를 누르면 해당 영역만 다시 그립니다.",
    usage: "이용 내역",
    usageText: "이번 달 문서 128건",
    raise: "오류 발생시키기",
    custom: "커스텀 프레임",
  },
} satisfies FurtherTexts<typeof import("../../demos/error-boundary")>;
