import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    rows: ["출장 교통비", "명함 인쇄", "사무용품", "등기 우편"],
    dates: ["12월 8일", "12월 4일", "12월 3일", "12월 1일"],
    chosen: "2개 선택됨",
    archive: "보관",
    remove: "삭제",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/action-bar")>;
