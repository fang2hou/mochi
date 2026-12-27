import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    pip: "문서 Picture-in-Picture",
    follows: "iframe 내부",
    followsNote:
      "iframe 안에서 연 오버레이는 PortalHost가 없어도 해당 iframe 문서 안에 자동으로 렌더링됩니다.",
    pipNote:
      "분리된 창 안의 콘텐츠를 PortalHost로 감싸야 메뉴, 툴팁, 다이얼로그가 원래 창이 아닌 해당 창 안에 열립니다.",
    elapsed: "경과 시간",
    elapsedText: "24분 지났습니다.",
    end: "회의 종료",
    endTitle: "회의를 종료할까요?",
    endText: "녹음도 함께 중지됩니다.",
    back: "돌아가기",
    endIt: "종료",
    actions: "작업",
    write: "메모 추가",
    later: "나중에 다시 확인",
    inWindow: "현재 창 안에 열립니다",
    hint: "안내",
    other: "iframe 문서",
    openPip: "별도 창으로 띄우기",
    closePip: "페이지로 되돌리기",
    away: "분리된 창에 표시 중입니다",
    missing: "이 브라우저에서는 문서 Picture-in-Picture를 지원하지 않습니다.",
  },
} satisfies FurtherTexts<typeof import("../../demos/portal-host")>;
