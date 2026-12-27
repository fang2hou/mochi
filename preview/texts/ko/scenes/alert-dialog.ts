import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { title: "사진 12장을 삭제할까요?", cancel: "취소", remove: "삭제" },
} satisfies FurtherTexts<typeof import("../../../scenes/alert-dialog")>;
