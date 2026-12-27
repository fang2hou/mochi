import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    done: "완료됨",
    doneNote: "완료된 호출을 클릭하면 입력값과 실행 결과를 확인할 수 있습니다.",
    running: "실행 중",
    failed: "실패",
    failedNote:
      "실패한 호출은 오류 원인을 바로 볼 수 있도록 자동으로 펼쳐집니다.",
    simple: "상세 정보 없음",
    scene: "실행부터 완료까지",
    again: "다시 재생",
    looking: "다음 주 예약 가능한 회의실 조회 중",
    looked: "다음 주 예약 가능한 회의실 조회 완료",
    daysLabel: "기간",
    days: "1월 4일(월)부터 1월 8일(금)까지",
    peopleLabel: "인원",
    people: "8명 이상",
    timeLabel: "시간",
    time: "오후 1시부터 5시까지",
    free: "수요일 오후 1시부터 5시까지 대회의실 예약 가능. 나머지 회의실은 정원 미달.",
    contacts: "거래처 원장에서 담당자 연락처 조회 완료",
    companyLabel: "거래처",
    company: "타래모루",
    departmentLabel: "부서",
    department: "구매팀",
    found:
      "구매팀 담당자는 조현우 과장입니다. 오전 10시 이후 전화 연결이 가장 원활합니다.",
    mail: "조현우 과장에게 메일 발송 실패",
    toLabel: "받는 사람",
    to: "타래모루 조현우 과장",
    subjectLabel: "제목",
    subject: "타래모루 견적서 송부의 건",
    refused:
      "첨부 파일 용량이 25MB를 초과하여 상대방 메일 서버에서 수신을 거부했습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/tool-call")>;
