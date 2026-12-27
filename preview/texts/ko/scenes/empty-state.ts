import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    done: "모두 처리했습니다. 잠시 쉬어 가세요.",
    short: "모두 끝났습니다.",
    write: "메일 쓰기",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/empty-state")>;
