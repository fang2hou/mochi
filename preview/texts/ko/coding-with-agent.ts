import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    example: "할인 계산을 고치고 커밋하기",
    exampleReviewing: "변경을 하나씩 확인하기",
    project: "게스트하우스 예약",
    wish: "3박 회원 할인이 프런트 영수증보다 2원 많아요. 4,443원이 아니라 4,441원이 나오게 고쳐 주세요.",
    plan: [
      "할인을 반올림하는 곳 찾기",
      "숙박 전체 합계에서 한 번만 처리하기",
      "영수증 금액으로 테스트하기",
      "요금표와 설명 맞추기",
    ],
    steps: {
      read: "price.ts를 읽었습니다",
      find: "‘discount’를 검색해 파일 4개에서 찾았습니다",
      round: "price.ts의 반올림을 고쳤습니다",
      check: "테스트의 기댓값을 영수증 금액으로 바꿨습니다",
      fail: "테스트를 실행했고 1개가 실패했습니다",
      again: "price.ts를 버림으로 바꿨습니다",
      cases: "1박부터 3박까지의 테스트를 추가했습니다",
      pass: "테스트를 실행했고 모두 통과했습니다",
      row: "요금표에 할인 행을 추가했습니다",
      columns: "요금표를 다시 두 열로 바꿨습니다",
      note: "README 설명을 고쳤습니다",
    },
    doing: {
      read: "price.ts를 읽는 중",
      find: "‘discount’를 검색하는 중",
      round: "price.ts를 고치는 중",
      check: "테스트의 기댓값을 고치는 중",
      fail: "테스트를 실행하는 중",
      again: "price.ts를 다시 고치는 중",
      cases: "테스트를 추가하는 중",
      pass: "테스트를 실행하는 중",
      row: "요금표를 고치는 중",
      columns: "요금표의 열을 고치는 중",
      note: "README를 고치는 중",
    },
    byHand: {
      fail: "직접 계산해 보니 아직 1원이 많습니다",
      pass: "직접 계산해 보니 영수증 금액과 같습니다",
    },
    running: "작업하는 중",
    ran: (count: number) => `${count}단계를 마쳤습니다`,
    step: (step: number) => `${step}단계`,
    changes: {
      round: {
        label: "한 번만 반올림",
        reason:
          "1박마다 따로 반올림해서 3박이면 2원이 많아졌습니다. 이제 합계에서 한 번만, 영수증처럼 버림합니다.",
        first: "합계를 한 번만 반올림합니다.",
        outcome: "3박이 4,442원이 되어 테스트에 실패했습니다",
        outcomeByHand: "3박이 4,442원이 되어 아직 1원이 많습니다",
        redone: "함수를 따로 두지 않고 합계를 계산하는 곳에서 바로 버림합니다.",
      },
      check: {
        label: "테스트의 기댓값",
        reason: "이 테스트는 잘못 계산된 결과를 맞는 금액으로 보고 있었습니다.",
      },
      cases: {
        label: "1박부터 3박까지의 테스트",
        reason: "몇 박이든 영수증과 1원까지 맞는지 확인합니다.",
        redone: "오래 묵어도 어긋나지 않는지 7박도 함께 확인합니다.",
      },
      row: {
        label: "할인 행",
        reason: "1박마다 붙던 할인이 없어져서 합계 위에 한 줄로 보여 줍니다.",
        redone: "행 이름에 할인율도 넣었습니다.",
      },
      columns: {
        label: "요금표의 열 너비",
        reason: "할인 열이 없어져서 남은 두 열에 맞췄습니다.",
      },
      note: {
        label: "README 설명",
        reason: "1박마다 반올림한다는 설명이 그대로 남아 있었습니다.",
      },
    },
    leave: "price.test.ts의 테스트를 실행해도 될까요?",
    answer:
      "모두 6곳을 바꿨습니다. 3박 할인은 이제 4,441원으로 영수증과 같습니다.",
    answerByHand:
      "모두 6곳을 바꿨습니다. 계산으로는 3박 할인이 4,441원이지만, 테스트는 실행하지 않았습니다.",
    chat: "에이전트",
    askAgent: "에이전트에게 부탁",
    placeholder: "무엇을 고칠까요?",
    onlyHere: "변경을 하나 골라 다른 안을 요청하면 그곳만 다시 고칩니다.",
    asked: (label: string, why: string) => `${label}: ${why}`,
    redone: "고쳤습니다. 코드에서 확인해 주세요.",
    files: "파일",
    changed: "변경됨",
    all: "전체",
    nothing: "아직 변경이 없습니다",
    beside: "나란히 보기",
    wrap: "긴 줄 줄바꿈",
    takeFile: "이 파일 반영",
    follow: "작업 중인 곳으로",
    needsLeave: "테스트를 실행하려면 허락이 필요합니다",
    open: (count: number) => `제안 ${count}개`,
    leaveAll: "모두 그대로 두기",
    toSummary: "요약 보기",
    terminal: "테스트",
    closeTerminal: "테스트 결과 닫기",
    runs: (run: number, isFailed: boolean) =>
      `${run}차 ${isFailed ? "실패" : "통과"}`,
    done: (taken: number, left: number) =>
      left === 0
        ? `변경 ${taken}개를 반영했습니다.`
        : `${taken}개를 반영하고 ${left}개는 그대로 두었습니다.`,
    unchanged: "코드는 그대로입니다.",
    filesName: "파일",
    linesName: "줄",
    testsName: "테스트",
    untested: "실행 안 함",
    testsBefore: (all: number) => `확인 전에 ${all}개 모두 통과`,
    retest: {
      doing: "반영한 내용으로 테스트를 다시 실행하는 중",
      done: (failed: number) =>
        failed === 0
          ? "반영한 내용으로 테스트를 다시 실행했고 모두 통과했습니다"
          : `반영한 내용으로 테스트를 다시 실행했고 ${failed}개가 실패했습니다`,
    },
    message: "커밋 메시지",
    commitText:
      "회원 할인을 한 번만 반올림\n\n1박마다 반올림하지 않고 숙박 합계에서 한 번만 버림한다.",
    commit: "커밋",
    mend: "고쳐 달라고 하기",
    commitAnyway: "그대로 커밋",
    wouldPass: (labels: readonly string[]) =>
      ` 제안한 대로 ${labels.map((label) => `‘${label}’`).join(", ")} 항목을 바꾸면 테스트를 통과합니다.`,
    mending: {
      doing: (labels: readonly string[]) =>
        `${labels.map((label) => `‘${label}’`).join(", ")} 항목을 고치는 중`,
      done: (labels: readonly string[]) =>
        `${labels.map((label) => `‘${label}’`).join(", ")} 항목을 고쳤습니다`,
    },
    committed: "커밋했습니다",
    close: "닫기",
  },
} satisfies FurtherTexts<typeof import("../../demos/coding-with-agent")>;
