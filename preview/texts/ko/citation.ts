import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "본문 내 출처",
    list: "출처 목록",
    scene: "출처가 달린 답변",
    sceneNote:
      "출처 번호에 호버하거나 포커스를 두면 원문 발췌 내용을 미리 봅니다.",
    first: "미사용 연차는 최대 5일까지 내년으로 이월할 수 있어요",
    second: ". 이월된 연차는 3월 31일까지 사용해야 해요",
    third:
      ". 1월 잔여 연차에 반영되려면 12월 18일까지 부서장 승인을 받아야 해요",
    end: ".",
    sources: [
      {
        title: "휴가 규정 제4조",
        place: "취업규칙 안내",
        excerpt:
          "미사용 연차 유급휴가는 최대 5일까지 다음 해로 이월할 수 있습니다.",
        href: "#source",
      },
      {
        title: "이월된 연차의 사용 기한은 언제까지인가요?",
        place: "인사 FAQ",
        excerpt: "이월된 연차는 3월 31일까지 사용하지 않으면 소멸됩니다.",
        href: "#source",
      },
      {
        title: "2026년 연차 마감 안내",
        place: "사내 공지",
        excerpt:
          "12월 18일까지 승인이 완료된 신청 건만 1월 잔여 일수에 반영됩니다.",
      },
    ],
  },
} satisfies FurtherTexts<typeof import("../../demos/citation")>;
