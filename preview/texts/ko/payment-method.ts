import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    checkout: "결제 화면",
    checkoutNote:
      "선택한 수단이 그 자리에서 펼쳐지며, 현재 지역에서 자주 쓰는 수단이 먼저 나옵니다.",
    basic: "기본 사용법",
    marks: "브랜드 로고",
    marksNote:
      "A row with a known kind shows its mark automatically. Standalone marks come from payment-marks.",
    code: "QR 코드",
    codeNote:
      "until로 만료 시각을 정하고, 사용자가 재발급을 누르면 onRenew가 실행됩니다.",
    expiredCode: "만료된 QR 코드",
    order: "지역별 정렬",
    orderNote: "전달한 순서를 그대로 유지하려면 byLocale={false}로 설정합니다.",
    disabled: "비활성화",
    total: "결제 금액",
    sum: "38,000원",
    pay: "38,000원 결제",
    savedName: "Visa 끝자리 4242",
    savedNote: "유효기간 08/29",
    addCard: "새 카드 추가",
    scan: "휴대폰으로 스캔",
    scanNote: "앱을 열고 이 코드를 스캔해 결제하세요.",
    openApp: "기기에서 결제를 승인해 주세요.",
    bankNote:
      "주문이 접수되면 입금 계좌를 안내해 드립니다. 3일 안에 입금해 주세요.",
    phone: "휴대폰 번호",
    phoneSample: "010-1234-5678",
    phoneNote: "편의점 계산대에서 보여 줄 결제 번호를 문자로 보내 드립니다.",
    bankTime: "영업일 기준 1~2일 소요",
    cashTime: "3일 이내 결제",
    ownName: "키나코페이",
    ownNote: "잔액 52,000원",
    unavailable: "이 주문에서는 사용할 수 없습니다",
    advice: "목록은 간결하게",
    adviceDo: "자주 쓰는 결제 수단만 먼저 보여 주고 나머지는 접어 둡니다.",
    adviceDont: "모든 결제 수단을 처음부터 한꺼번에 펼치지 마세요.",
    ownMark: "자체 로고",
    ownMarkNote:
      "mark로 기본 로고 대신 원하는 아이콘이나 이미지를 넣을 수 있습니다.",
    markForms: "Symbol or full mark",
    markTones: "Brand colors or a single color",
    listTones: "Mark colors in the list",
    listTonesNote:
      "By default, marks take on their colors on hover and when selected. markTone keeps one version.",
    title: "결제 수단",
  },
} satisfies FurtherTexts<typeof import("../../demos/payment-method")>;
