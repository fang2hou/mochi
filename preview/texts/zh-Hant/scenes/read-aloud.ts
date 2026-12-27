import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["明天", "天氣晴朗，", "到戶外", "散散步。"],
} satisfies FurtherTexts<typeof import("../../../scenes/read-aloud")>;
