import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote: "기본 아이콘으로는 lucide-react의 선 아이콘을 사용합니다.",
    filled: "채움 아이콘",
    filledNote:
      "켜진 상태나 활성 상태에는 lucide-extended-react의 채움 아이콘을 씁니다.",
    duotone: "듀오톤 아이콘",
    duotoneNote:
      "빈 상태처럼 은은하게 표현할 자리에는 lucide-extended-react의 듀오톤 아이콘을 20px 이상으로 사용하세요. 특히 라이트 모드에서 자연스럽습니다.",
    off: "꺼짐",
    on: "켜짐",
    sizes: "크기",
    sizesNote:
      "크기에 맞춰 선 굵기가 함께 조절되어 시각적 무게감이 일정합니다.",
    optical: "시각적 크기 보정",
    opticalNote:
      "주변 아이콘보다 유독 작아 보이는 아이콘에는 opticalScale(예: 1.15)을 지정해 균형을 맞출 수 있습니다.",
    before: "보정 전",
    after: "보정 후",
    own: "전용 글리프",
    ownNote:
      "속이 꽉 찬 일시정지와 정지 아이콘이 필요할 때는 PauseGlyph와 StopGlyph를 사용합니다.",
    scene: "녹음 컨트롤",
    sceneNote:
      "색이 깔린 타일 위에 아이콘을 따로 올리지 말고 버튼 안에 바로 넣어 사용하세요.",
    stop: "녹음 중지",
    pause: "일시정지",
    mic: "마이크 점검",
    search: "검색",
  },
} satisfies FurtherTexts<typeof import("../../demos/icon")>;
