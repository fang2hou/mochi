import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "김서연",
    welcome: "반갑습니다, 서연 님",
    signIn: "로그인",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/sign-in")>;
