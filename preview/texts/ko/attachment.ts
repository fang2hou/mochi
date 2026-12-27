import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    longName: "긴 파일 이름",
    retry: "업로드 실패 후 재시도",
    sizes: "크기",
    sizesNote:
      "파일 이름이 길면 가운데를 줄여 버전, 날짜, 확장자가 가려지지 않게 유지합니다.",
    picture: "이미지",
    uploading: "업로드 중",
    preparing: "준비 중",
    failed: "실패",
    scene: "여러 파일 첨부",
    sceneNote: "업로드 중인 파일도 바로 제거할 수 있습니다.",
    restore: "처음부터 다시",
    tooLarge: "20MB 초과",
    contract: "용역 계약서.pdf",
    expenses: "수도권_출장비_정산내역_2026_하반기_최종_v3.xlsx",
    slides: "이사회 보고 자료.pptx",
    recording: "12월 22일 주간 회의.m4a",
    photo: "회의실 화이트보드.jpg",
    archive: "최근 3개년 세금계산서.zip",
  },
} satisfies FurtherTexts<typeof import("../../demos/attachment")>;
