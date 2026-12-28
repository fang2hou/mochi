import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    read: "평균 평점",
    readNote:
      "별은 0.5 단위로 반올림되며 count를 함께 전달하면 정확한 평균이 옆에 표시됩니다.",
    single: "개별 리뷰",
    give: "평점 남기기",
    howWas: "이 셔츠는 어떠셨습니까?",
    sizes: "크기",
    none: "평점 없음",
    disabled: "비활성화",
    shirt: "리넨 셔츠",
  },
} satisfies FurtherTexts<typeof import("../../demos/rating")>;
