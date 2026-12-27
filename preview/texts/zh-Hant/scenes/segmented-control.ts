import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { label: "範圍", day: "日", week: "週", month: "月" },
} satisfies FurtherTexts<typeof import("../../../scenes/segmented-control")>;
