import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    loading: "불러오는 중",
    loadingNote:
      "loading과 들어올 화면 모양에 맞춘 skeleton을 함께 전달하면 깜빡임 없이 자연스럽게 이어집니다.",
    reload: "다시 불러오기",
    swap: "교차 전환",
    swapNote:
      "전환 도중에 다시 항목을 바꿔도 화면이 부드럽게 겹쳐 바뀌며 높이도 자연스럽게 조절됩니다.",
    plan: "요금제",
    names: { light: "개인", team: "팀", company: "기업" },
    facts: {
      light: [
        ["인원", "1명"],
        ["보관 기간", "30일"],
      ],
      team: [
        ["인원", "최대 20명"],
        ["보관 기간", "1년"],
        ["공유 범위", "팀 내부"],
        ["고객 지원", "이메일"],
      ],
      company: [
        ["인원", "무제한"],
        ["보관 기간", "무제한"],
        ["공유 범위", "사내 및 외부 공유"],
      ],
    },
    below: "요금제는 언제든지 변경할 수 있습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/content-transition")>;
