import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    form: "카드 입력 폼",
    formNote:
      "PaymentCardForm은 입력한 내용을 카드에 실시간으로 비춰 줍니다. 프로토타입 전용이므로 실제 서비스에서는 결제 대행사의 호스티드 필드를 쓰세요.",
    hosted: "호스티드 필드 연동",
    hostedNote:
      "호스티드 필드는 카드 번호를 외부에 노출하지 않습니다. 필드가 알려 주는 브랜드와 포커스 위치만 network와 focus로 넘기세요.",
    networks: "카드 브랜드",
    networksNote:
      "카드 번호로 브랜드를 판별해 로고, 카드 색상, 숫자 간격, 보안 코드 자릿수를 맞춥니다.",
    code: "보안 코드",
    codeNote:
      'focus="code"가 되면 카드가 뒤집힙니다. Amex는 보안 코드가 앞면에 표시됩니다.',
    saved: "저장된 카드",
    savedNote: "last4만 넘기면 끝 네 자리만 표시합니다.",
    selected: "선택됨",
    expired: "만료됨",
    sizes: "크기",
    list: "목록에 넣기",
    listNote: 'size="mini"는 목록 한 줄에 들어가는 작은 크기입니다.',
    custom: "색상과 로고 지정",
    customNote:
      "color로 카드 바탕색을 정하고, marks에는 기본 로고 대신 쓸 이미지를 넘깁니다.",
    errors: "오류 표시",
    numberError: "카드 번호를 확인해 주세요",
    expiryError: "유효기간이 지난 카드입니다",
    holder: "KIM SEOYEON",
    work: "법인 카드",
    private: "개인 카드",
    expires: "유효기간 08/29",
    ended: "03/26 만료",
    expiredBadge: "만료됨",
    pay: "38,000원 결제",
    advice: "필요한 정보만 보여 주기",
    adviceDo: "저장된 카드는 끝 네 자리만 표시합니다.",
    adviceDont: "저장된 카드의 전체 번호를 다시 노출하지 마세요.",
    accepted: "Accepted networks",
    acceptedNote:
      "Until the number is recognized, the marks of the networks in accepted stand in a row. An empty list removes them.",
  },
} satisfies FurtherTexts<typeof import("../../demos/payment-card")>;
