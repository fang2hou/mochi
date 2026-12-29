import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    start: "시작 시간",
    empty: "비어 있는 상태",
    kept: "지우기 버튼 숨김",
    keptNote:
      "clearable={false}로 설정하면 선택한 시간을 바꿀 수는 있지만 지울 수는 없습니다.",
    limits: "범위와 간격",
    limitsNote:
      "min, max, step으로 목록을 정하며, 여기서는 9:00부터 18:00까지 30분 간격으로 표시됩니다.",
    taken: "선택 불가 시간",
    takenNote:
      "unavailable이 true를 반환하는 시간은 목록에 보이지만 선택할 수 없습니다.",
    inField: "폼에서 사용",
    inFieldNote:
      "레이블, 설명, 오류, name, required 및 초기화는 다른 입력란과 똑같이 동작합니다.",
    reminder: "매일 알림",
    reminderHelp: "평일마다 이 시간에 알림을 보냅니다",
    needTime: "시간을 선택해 주세요",
    save: "저장",
    clearIt: "초기화",
    dayAndTime: "날짜와 시간",
    day: "날짜",
    time: "시간",
    disabled: "비활성화",
    langs: "다국어 표기",
    advice: "사용 팁",
    adviceDo1: "15분이나 30분처럼 일정을 잡을 때 자주 쓰는 간격을 사용합니다.",
    adviceDont1:
      "1분 단위로 제공하면 목록이 너무 길어져 한눈에 훑어보기 어렵습니다.",
    adviceDo2:
      "시작과 종료 시간을 함께 다룰 때는 소요 시간을 유지해 주는 TimeRangePicker를 사용합니다.",
    adviceDont2:
      "하나의 일정에 두 개의 시간 선택 입력란을 나란히 두지 않습니다.",
    end: "종료 시간",
  },
} satisfies FurtherTexts<typeof import("../../demos/time-picker")>;
