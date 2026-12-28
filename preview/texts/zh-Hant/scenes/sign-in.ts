import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "陳品妤",
    welcome: "歡迎回來，品妤",
    signIn: "登入",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/sign-in")>;
