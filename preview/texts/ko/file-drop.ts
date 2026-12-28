import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    limits: "형식 및 크기 제한",
    limitsNote:
      "accept 또는 maxBytes 조건에 맞지 않는 파일은 사유와 함께 표시되며 onFiles로 전달되지 않습니다.",
    single: "단일 파일",
    disabled: "비활성화",
    claim: "영수증 업로드",
    receipts: "영수증",
    photo: "사원증 사진",
    hotel: "호텔 영수증.pdf",
    train: "승차권.jpg",
  },
} satisfies FurtherTexts<typeof import("../../demos/file-drop")>;
