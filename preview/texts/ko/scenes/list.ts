import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: [
    ["내년도 사업 계획", "서연, 오늘 오전"],
    ["사무실 이전 안내", "어제"],
    ["신입 교육 자료", "12월 4일"],
    ["자리 배치도", "12월 1일"],
  ],
} satisfies FurtherTexts<typeof import("../../../scenes/list")>;
