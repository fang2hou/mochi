import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    before: ["已寄出邀請", "已確認名單", "已排定座位"],
    now: "正在列印名牌",
    then: "已列印名牌",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/agent-steps")>;
