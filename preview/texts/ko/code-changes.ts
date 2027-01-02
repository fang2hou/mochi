import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inHand: "변경을 하나씩 고르기",
    inHandNote:
      "이유는 변경 위에, 버튼은 아래에 있습니다. 반영하기 전에 직접 고칠 수 있습니다.",
    floor: "합계에서 한 번만 버림합니다.",
    name: "할인율에 이름을 붙였습니다.",
    screen: "전체 화면으로 보기",
    beside: "두 버전을 나란히 보기",
    attempts: "다시 고친 변경과 이전 안",
    attemptsNote:
      "이전 안을 earlier로 넘기면 서로 바꿔 가며 비교할 수 있습니다. 이전 안은 읽기만 하고, 반영할 수 있는 것은 최신 안입니다.",
    first: "합계를 반올림합니다.",
    outcome: "3박에서 1원이 많아졌습니다",
    second: "영수증처럼 버림합니다.",
    working: "에이전트가 고치는 동안",
    workingReason: "다른 안을 쓰고 있습니다.",
    lines: "변경 없는 코드와 강조된 줄",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-changes")>;
