import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    fields: "남은 항목 차례대로 확인",
    fieldsNote:
      "useReview가 확인 상태와 다음 순서를 관리합니다. 항목을 확인하면 다음 항목으로 포커스가 넘어갑니다.",
    groups: "긴 양식에서 구간 묶기",
    groupsNote: "group 값이 같은 항목끼리 나란히 묶여 표시됩니다.",
    done: "모두 확인됨",
    checkNext: "다음 항목 확인",
    name: "회사명",
    nameValue: "주식회사 솔내제지",
    street: "도로명 주소",
    streetValue: "산업로 215",
    streetBefore: "창업로 88",
    streetAsks: "6월에 이전했습니다. 기존 정보에는 이전 주소로 남아 있습니다.",
    city: "시군구",
    cityValue: "수원시 영통구",
    phone: "전화번호",
    phoneValue: "031-555-0178",
    phoneOther: "031-555-0173",
    phoneAsks:
      "계약서 표와 바닥글의 끝자리 숫자가 서로 다릅니다. 어느 쪽이 맞나요?",
    terms: "결제 기한",
    termsValue: "30일",
    termsOther: "45일",
    termsAsks:
      "계약서에는 30일로 되어 있으나 최근 이메일에서는 45일을 제안했습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/review-strip")>;
