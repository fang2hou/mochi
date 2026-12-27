import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    vertical: "세로 구분선",
    withText: "텍스트 포함",
    twelve: "12개 항목",
    updated: "오후 2:32 수정",
    name: "박지훈",
    day: "12월 7일",
    scene: "로그인 방식 구분",
    sceneNote: "",
    email: "이메일로 로그인",
    or: "또는",
    company: "SSO로 로그인",
  },
} satisfies FurtherTexts<typeof import("../../demos/separator")>;
