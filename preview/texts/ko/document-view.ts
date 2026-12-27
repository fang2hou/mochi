import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "값 위치 강조하기",
    basicNote:
      "place에 DocumentPlace의 id를 넘기면 해당 위치를 형광펜처럼 표시합니다.",
    close: "확대해서 보기",
    closeNote: 'zoom="close"를 지정하면 선택한 위치로 화면을 옮겨 확대합니다.',
    slip: "영수증 용지",
    picture: "이미지 위 영역 지정",
    pictureNote:
      "이미지 크기 대비 백분율로 left, top, width, height를 담은 box를 넘깁니다.",
    invoice: "청구서",
    issuer: "주식회사 솔내제지",
    number: "청구 번호",
    numberValue: "2026-118",
    due: "납부 기한",
    dueValue: "2027년 1월 15일",
    amount: "청구 금액",
    amountValue: "1,280,000원",
    thanks: "거래해 주셔서 감사합니다.",
    receipt: "영수증",
    shop: "온담식당",
    lunch: "점심 정식",
    lunchPrice: "15,000원",
    coffee: "커피",
    coffeePrice: "4,000원",
    total: "합계",
    totalValue: "19,000원",
    plan: "평면도",
    quiet: "집중 업무실",
    kitchen: "탕비실",
  },
} satisfies FurtherTexts<typeof import("../../demos/document-view")>;
