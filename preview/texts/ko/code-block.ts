import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    longCommand: "긴 명령어",
    file: "파일 이름 표시",
    fileNote: "긴 줄은 줄바꿈되지 않고 가로로 스크롤됩니다.",
    painted: "구문 강조",
    paintedNote: "별도의 구문 강조기로 처리한 노드를 children으로 전달하세요.",
    long: "최대 줄 수",
    longNote: "내용이 maxRows보다 길면 세로 스크롤이 생깁니다.",
    command: "한 줄 명령어",
    commandNote: "긴 명령어는 한 줄을 유지한 채 가로로 스크롤됩니다.",
    query: "overdue-invoices.sql",
    comment: "-- 30일 넘게 연체된 세금계산서, 금액 큰 순",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-block")>;
