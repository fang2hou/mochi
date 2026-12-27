import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    counting: "중요한 기준 고르기",
    countingNote:
      "scores에는 기준마다 0에서 1 사이의 점수를 넣습니다. 켜진 기준의 가중치가 높아지면서 항목 순서가 바뀝니다.",
    pictures: "사진과 추천 이유",
    picturesNote:
      "reason과 drawback에는 각각 한 문장씩 넣고, because에는 현재 1순위인 이유를 적습니다.",
    pending: "검색 중일 때",
    pendingNote: "pending에 아직 불러오는 중인 항목 수를 넣습니다.",
    lamps: "책상 스탠드",
    bright: "더 밝은 것",
    small: "자리 덜 차지",
    cheap: "더 저렴한 것",
    arm: "롱암 스탠드",
    clip: "클립 라이트",
    dome: "미니 돔",
    armPrice: "₩68,000",
    clipPrice: "₩29,000",
    domePrice: "₩45,000",
    armReason: "모니터 두 대를 놓은 넓은 책상까지 고르게 비춥니다.",
    armDrawback: "받침대가 커서 자리를 많이 차지합니다.",
    clipReason: "선반에 집어 고정하므로 책상 위 공간을 쓰지 않습니다.",
    clipDrawback: "밝기가 약해 오래 책을 읽기에는 어둡습니다.",
    domeReason: "빛이 은은하고 받침대가 작습니다.",
    domeDrawback: "기둥 각도를 조절할 수 없습니다.",
    because: "작은 책상에는 미니 돔이 가장 잘 맞습니다.",
    advice: "아쉬운 점도 함께 적기",
    adviceDo: "추천 항목을 포함해 모든 선택지에 단점을 함께 적어 주세요.",
    adviceDont:
      "모든 항목을 칭찬만 하지 마세요. 셋 다 최고라고 하면 고를 수가 없습니다.",
    praise: "어떤 책상에나 완벽하게 어울리는 최고의 스탠드입니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/ranked-choice")>;
