import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    received: "선물 받은 기프트카드",
    receivedNote:
      "카드를 누르면 코드가 열립니다. CardWallet 안에 멤버십 카드와 함께 넣을 수도 있습니다.",
    partly: "일부 금액 사용",
    give: "기프트카드 선물하기",
    looks: "디자인",
    looksNote: "color로 카드 배경과 일러스트 색상을 함께 바꿉니다.",
    withPin: "PIN 번호 표시",
    withPinNote: "codeNote로 카드 번호 아래에 보조 문구를 덧붙입니다.",
    advice: "남은 잔액 보여 주기",
    adviceDo:
      "계산대에 가기 전부터 카드에서 잔액과 유효기간을 바로 확인할 수 있습니다.",
    adviceDont: "처음 금액만 적혀 있으면 얼마가 남았는지 알 수 없습니다.",
    shop: "푸른잎책방",
    giver: "서연",
    message: "생일 축하해, 좋은 책 만나길",
    until: "2027. 12. 31.까지",
    pay: "18,000원 결제",
    startOver: "다시 시작",
    giveTitle: "기프트카드 보내기",
    amountLabel: "금액",
    messageLabel: "메시지",
    toCheckout: "결제하러 가기",
    pin: "PIN 4826",
    currency: "KRW",
    amount: 50000,
    purchase: 18000,
    sums: [10000, 30000, 50000, 100000],
  },
} satisfies FurtherTexts<typeof import("../../demos/gift-card")>;
