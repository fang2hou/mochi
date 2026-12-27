import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    document: "문서에서 뽑은 사실",
    documentNote: "항목을 누르면 원문의 해당 위치가 열립니다.",
    kinds: "요청, 조건, 미확인 항목",
    kindsNote:
      "녹음의 특정 시점을 재생할 때는 plays를, 아직 답이 없는 항목에는 open을 넘깁니다.",
    plain: "원문 연결 없이 목록만",
    lease: "성수동_사무실_임대차계약서.pdf",
    leaseTitle: "임대차계약서",
    rent: "월 임대료 240만 원",
    rentPlace: "1페이지",
    rentWords: "월 차임: 2,400,000원",
    notice: "해지 통보는 3개월 전",
    noticePlace: "3페이지",
    noticeWords: "계약 해지 통보 기간: 3개월",
    found: "계약서에서 추출",
    call: "통화에서 추출",
    wish: "요청",
    limit: "조건",
    question: "미확인",
    light: "책상 두 개가 들어가는 밝은 호실",
    budget: "월 250만 원 이하",
    parking: "무료 주차 공간이 있는가?",
  },
} satisfies FurtherTexts<typeof import("../../demos/finding-list")>;
