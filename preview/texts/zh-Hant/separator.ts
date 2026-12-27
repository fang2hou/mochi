import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    vertical: "垂直分隔線",
    withText: "嵌入文字",
    twelve: "共 12 項",
    updated: "14:32 更新",
    name: "陳冠宇",
    day: "12月7日",
    scene: "登入方式分隔",
    sceneNote: "",
    email: "使用電子郵件登入",
    or: "或",
    company: "使用企業 SSO 登入",
  },
} satisfies FurtherTexts<typeof import("../../demos/separator")>;
