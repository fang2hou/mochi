import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { today: "今天", time: "14:00", what: "看牙醫", retry: "重試" },
} satisfies FurtherTexts<typeof import("../../../scenes/error-boundary")>;
