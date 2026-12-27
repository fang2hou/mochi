import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    readings: "후보 값 고르기",
    readingsNote:
      "에이전트가 하나로 정하지 못할 때 readings로 후보를 넘깁니다. 하나를 누르면 바로 반영되고 닫힙니다.",
    changed: "변경된 값 확인",
    changedNote: "before에는 기존 값을, source에는 새 값의 출처를 넘깁니다.",
    certain: "확실한 값",
    certainNote:
      "asks가 없으면 일반 줄로 표시되며, 눌러서 직접 고칠 수도 있습니다.",
    empty: "찾지 못한 값",
    choice: "정해진 선택지만 표시",
    choiceNote: "onlyReadings를 켜면 직접 입력하는 칸을 숨깁니다.",
    checked: "확인 및 수정 완료",
    readOnly: "읽기 전용",
    amount: "금액",
    amountValue: "38,000원",
    amountOther: "33,000원",
    amountAsks:
      "영수증의 합계란과 카드 결제 금액이 일치하지 않습니다. 항목 합계는 카드 결제 금액과 같은 38,000원입니다.",
    amountNote: "항목 합계와 일치",
    street: "도로명 주소",
    streetValue: "산업로 215",
    streetBefore: "창업로 88",
    streetAsks: "6월에 이전했습니다. 기존 정보에는 이전 주소로 남아 있습니다.",
    streetSource: "법인등록증명서",
    changedFlag: "변경됨",
    city: "시군구",
    cityValue: "수원시 영통구",
    phone: "전화번호",
    phoneAsks: "문서에서 전화번호를 찾지 못했습니다.",
    missingFlag: "누락",
    category: "분류",
    client: "접대비",
    travel: "출장 식비",
    categoryAsks: "고객사 미팅 직후에 결제한 2인 점심 식사입니다.",
    contact: "담당자",
    contactValue: "이민호",
    contactCorrection: "정수연",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-field")>;
