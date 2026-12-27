import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    link: "카드 연동하기",
    linkNote:
      "아무 숫자나 16자리를 입력하거나 스캔 버튼을 눌러 보세요. 자릿수를 모두 채우면 onCheck가 실행됩니다.",
    problems: "연동되지 않을 때",
    problemsNote:
      "오류가 나도 입력한 번호가 그대로 남아 다시 입력할 필요가 없습니다.",
    checkDigit: "오타 확인",
    checkDigitNote:
      "검증 숫자 계산법이 공개된 멤버십에만 rule의 check를 설정하세요. 이 예제에서는 끝자리가 8이어야 맞습니다.",
    unlinking: "연동 해제와 되돌리기",
    advice: "원인을 구체적으로 알리기",
    adviceDo:
      "연동되지 않은 이유를 알려 주고 입력한 번호는 그대로 남겨 둡니다.",
    adviceDont:
      "모호한 안내만 띄우고 입력창까지 비우면 무엇이 잘못됐는지 알 수 없습니다.",
    vague: "문제가 발생했습니다.",
    heading: "멤버십 카드 연동",
    programme: "태성포인트",
    second: "코스모아",
    shop: "태성마트",
    linkIt: "이 카드 연동하기",
    linkedCards: "연동된 멤버십 카드",
    linkedSince: "2026년 5월 12일 연동",
    linkedLater: "2026년 9월 3일 연동",
    unlinked: "연동 해제됨",
    unlink: "연동 해제",
    undo: "되돌리기",
    digits: 16,
    number: "2906284017359462",
    currency: "KRW",
    points: 3200,
    worth: 3200,
  },
} satisfies FurtherTexts<typeof import("../../demos/member-link")>;
