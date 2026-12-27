import type { FurtherTexts } from "../../src/define-texts";

export default {
  meetingTexts: {
    title: "회의 시간 잡기",
    note: "다섯 명의 캘린더와 두 시간대 속에서 모두가 되는 1시간을 찾습니다. 누가 비어 있는지만 보일 뿐 일정 내용은 드러나지 않습니다.",
    ask: "다음 주 출시 점검 회의를 서연, 지훈, 민수, 현우 님과 1시간 잡아 주세요. 현우 님은 베를린에 계십니다.",
    subject: "출시 점검 회의",
    people: {
      me: { name: "나", short: "나", place: "서울" },
      a: { name: "김서연", short: "서연", place: "서울" },
      b: { name: "박지훈", short: "지훈", place: "서울" },
      c: { name: "이민수", short: "민수", place: "서울" },
      far: { name: "정현우", short: "현우", place: "베를린" },
    },
    offset: -480,
    farShort: "베를린",
    length: "소요 시간",
    proposals: "추천 시간",
    best: "모두 비어 있고 오전 9시 이전 일정 없음",
    straight: (name) => `모두 비어 있음, ${name} 님은 앞 회의 직후 참석`,
    early: (name, time) => `모두 비어 있지만 ${name} 님 현지 시각으로 ${time}`,
    send: "4명에게 초대장 보내기",
    sendNote: "누르면 바로 이메일로 발송됩니다.",
    without: (names) => `${names} 참석이 어렵습니다.`,
    sent: "초대장 발송 완료",
    taken: (name) => `방금 ${name} 님에게 이 시간의 다른 일정이 잡혔습니다`,
    takenNote: (next) =>
      `초대장은 아직 보내지 않았습니다. 다음으로 좋은 시간은 ${next}입니다.`,
    take: (time) => `${time} 선택`,
    update: "4명에게 변경된 시간 보내기",
    updateNote:
      "새 초대장이 따로 가지 않고 기존 초대장의 시간이 업데이트됩니다.",
    updated: "변경된 시간 발송 완료",
    answers: "응답 현황",
    declined: "30분 뒤에 먼저 일어나야 합니다",
    scripts: {
      "다음 주 출시 점검 회의를 서연, 지훈, 민수, 현우 님과 1시간 잡아 주세요. 현우 님은 베를린에 계십니다.":
        {
          steps: [
            {
              plan: "5명의 캘린더에서 빈 시간 확인 중",
              result: "캘린더 5개 비교 완료",
              detail: "일정 제목은 읽지 않고 비어 있는지 여부만 확인했습니다.",
              ms: 2200,
            },
            {
              plan: "베를린 현지 시각 계산 중",
              result: "베를린 근무 시간 반영 완료",
              ms: 1300,
            },
          ],
          text: "다섯 분 모두 참석할 수 있는 시간이 몇 군데 되지 않습니다. 첫 번째 시간을 추천드리며, 주간 시간표에서 다른 칸을 누르거나 드래그해 직접 고르셔도 됩니다.",
          work: { kind: "meeting" },
        },
      sent: {
        text: "**{when}** 일정으로 초대장을 보냈습니다. 참석 여부가 도착하면 여기에 표시됩니다.",
        work: {
          kind: "answers",
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      answered: {
        text: "세 분이 수락했고, 민수 님은 앞 30분만 참석할 수 있다고 합니다. 그대로 1시간으로 둘까요?",
        next: ["30분이면 충분해요"],
      },
      "30분이면 충분해요": {
        steps: [
          {
            plan: "30분 기준으로 빈 시간 다시 찾는 중",
            result: "가능한 시간대 추가 확보",
            ms: 1400,
          },
        ],
        text: "30분으로 줄이면 원래 잡았던 시간에도 민수 님이 끝까지 함께할 수 있습니다. 다른 시간대도 더 열렸으니 옮기고 싶으시면 골라 보세요.",
        work: {
          kind: "meeting",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
        },
      },
      updated: {
        text: "바뀐 시간을 보냈습니다. **{when}** 일정으로 변경되었습니다.",
        work: {
          kind: "answers",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      settled: {
        text: "네 분 모두 수락했습니다. 모든 참석자의 캘린더에 회의가 등록되었습니다.",
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/meeting-texts")>;
