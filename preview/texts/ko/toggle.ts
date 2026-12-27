import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    pressed: "눌린 상태",
    pressedTones: "눌린 상태의 톤",
    iconOnly: "아이콘 단독",
    pressedIcons: "눌린 상태의 아이콘",
    counted: "건수 표시",
    iconSizes: "아이콘 크기",
    iconNote: "아이콘만 있는 토글에는 접근성 이름을 위해 label을 전달하세요.",
    tones: "톤",
    tonesNote: "활성화되면 글자가 굵어지지만 버튼 전체 너비는 변하지 않습니다.",
    unread: "안 읽은 항목만",
    pin: "고정",
    disabled: "비활성화",
    sizes: "크기",
    star: "즐겨찾기",
    filled: "켜졌을 때 채움 아이콘 사용",
    filledNote:
      "pressedIcon을 지정하면 토글이 켜졌을 때 채움 아이콘으로 바뀌어 표시됩니다.",
    bookmark: "북마크",
    notify: "알림",
    mine: "내 담당",
    bold: "굵게",
    scene: "구독 토글 버튼",
    follow: "업데이트 알림 받기",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle")>;
