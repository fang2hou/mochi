import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "이전 버전 확인과 복원",
    basicNote:
      "복원한 버전은 새 버전으로 맨 위에 쌓이므로 기존 기록이 사라지지 않습니다.",
    popover: "팝오버에 넣기",
    versions: "버전 기록",
    shorter: "분량 축소",
    edited: "인사말 다듬기",
    first: "초안",
    shorterExtent: "3곳",
    editedExtent: "1곳",
    restored: (name: string) => `복원됨: ${name}`,
  },
} satisfies FurtherTexts<typeof import("../../demos/version-list")>;
