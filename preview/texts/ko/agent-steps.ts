import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "완료됨",
    basicNote:
      "실행이 끝나면 한 줄 요약으로 접히며, 클릭하면 단계별 내역이 펼쳐집니다.",
    running: "실행 중",
    failed: "실패",
    list: "단계 목록만 표시",
    listNote:
      "바깥 컨테이너에 이미 헤더가 있다면 단계 목록만 단독으로 렌더링하세요.",
    scene: "실시간 진행",
    again: "다시 재생",
    export: "11월 세금계산서 내역 추출 완료",
    compare: "세금계산서와 입금 내역 대조 완료",
    comparing: "세금계산서와 입금 내역 대조 중",
    find: "연체된 세금계산서 3건 확인",
    finding: "연체된 세금계산서 확인 중",
    looked: "거래처 담당자 연락처 조회 완료",
    drafted: "입금 안내 메일 초안 작성 완료",
    lookup: "거래처 담당자 연락처 조회",
    lost: "거래처 담당자 연락처 조회 실패",
    draft: "입금 안내 메일 초안 작성",
    found:
      "세금계산서 128건 중 125건이 입금 완료되었고, 나머지 3건은 30일 넘게 연체된 상태예요.",
    noAccess:
      "고객사 원장 조회 권한이 없어요. 관리자가 권한을 부여해 주면 여기서부터 바로 이어서 진행할게요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/agent-steps")>;
