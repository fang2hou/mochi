import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    own: "커스텀 버튼",
    ownNote:
      "트랙의 첫 번째 자식으로 SelectionIndicator를 두고 활성 버튼에 data-selected를 지정하세요.",
    across: "컨테이너 간 이동",
    acrossNote:
      "서로 다른 컨테이너에 있는 표시자에 같은 group prop을 주면 이전 위치에서 새 위치로 배경이 이어지듯 미끄러집니다.",
    none: "선택 없음",
    switch: "보기 전환",
    meetings: "회의",
    knowledge: "문서",
    settings: "설정",
    clear: "선택 해제",
  },
} satisfies FurtherTexts<typeof import("../../demos/selection-indicator")>;
