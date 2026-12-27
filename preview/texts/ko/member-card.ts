import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    till: "계산대에서",
    tillNote:
      "카드마다 value를 지정합니다. Escape 키를 누르거나 카드를 다시 누르면 들어가며, 코드가 열려 있는 동안에는 화면이 꺼지지 않습니다.",
    programs: "일본의 포인트 서비스",
    programsNote:
      "로고는 point-marks에서 가져오며, 실제 카드 디자인은 보호되므로 카드 바탕은 단순하게 표시합니다.",
    one: "카드 한 장",
    oneNote:
      "defaultOpen을 켜면 처음부터 코드가 펼쳐집니다. 번호를 누르면 복사됩니다.",
    levels: "등급과 진행률",
    stamps: "스탬프",
    formats: "바코드와 QR 코드",
    formatsNote: "바코드는 Code 128 규격이며 영문자와 숫자만 넣을 수 있습니다.",
    codeNote: "표시 번호와 다른 스캔 코드",
    codeNoteNote:
      "스캔할 값은 code로, 화면에 보여 주고 복사할 값은 number로 넘깁니다.",
    advice: "카드 정보 함께 보여 주기",
    adviceDo:
      "직원이 어떤 멤버십 카드인지 한눈에 알아보고 바로 코드를 스캔할 수 있습니다.",
    adviceDont: "번호만 있으면 직원이 직접 손으로 입력해야 합니다.",
    link: "카드 연동",
    first: "솔잎포인트",
    second: "여울리워드",
    shop: "초록담장마트",
    cafe: "모퉁이오븐",
    level: "실버",
    nextLevel: "골드",
    untilNext: "260포인트",
    expiry: "1월 31일에 120포인트 소멸",
    reward: "스탬프 10개 모으면 커피 1잔 무료",
    rewardReady: "다음 커피 1잔은 무료입니다",
    addStamp: "스탬프 찍기",
    newCard: "새 카드 시작",
    codeChanges: "5분마다 갱신됨",
    currency: "KRW",
    points: 3200,
    worth: 3200,
    secondPoints: 1150,
    secondWorth: 1150,
    shopPoints: 740,
  },
} satisfies FurtherTexts<typeof import("../../demos/member-card")>;
