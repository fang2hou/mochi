import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    menus: ["파일", "편집", "보기"],
    items: ["실행 취소", "다시 실행", "찾기…"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/menubar")>;
