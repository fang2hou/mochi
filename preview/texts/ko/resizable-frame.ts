import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "너비",
    basicNote:
      "가장자리의 핸들을 드래그하여 너비를 조절하고, 더블 클릭하면 처음 너비로 돌아갑니다.",
    both: "너비와 높이",
    height: "높이",
    limits: "최소 및 최대 크기",
    limitsNote:
      "크기 범위는 minSize 및 maxSize 속성으로 제한하고, 드래그할 때 걸리는 크기는 snaps 속성으로 지정합니다.",
    controlled: "크기 제어",
    disabled: "비활성 상태",
    advice: "사용 가이드",
    doText:
      "다양한 너비에 맞춰 컴포넌트가 어떻게 반응하는지 직접 확인하게 할 때 사용합니다.",
    dontText:
      "앱 화면의 영역을 나누는 용도로는 쓰지 않으며, 그러한 레이아웃에는 크기 조절 패널을 사용합니다.",
    letterTitle: "팀 점심 식사 일정 변경",
    letterText:
      "목요일로 예정했던 팀 점심은 배포 일정과 겹쳐 금요일 12시 반으로 옮겼습니다. 장소는 예약해 둔 역삼동 파스타 식당입니다. 참석이 어려운 분은 수요일까지 지훈 님께 알려 주시기 바랍니다.",
    device: "기기 크기",
    phone: "휴대폰",
    tablet: "태블릿",
    projects: "프로젝트",
  },
} satisfies FurtherTexts<typeof import("../../demos/resizable-frame")>;
