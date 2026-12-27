import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { ask: "要寄出請款單嗎？", yes: "寄出", no: "先不要", done: "已寄出" },
} satisfies FurtherTexts<typeof import("../../../scenes/approval")>;
