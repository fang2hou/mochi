import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { rest: "휴식", later: ["5분", "10분"], more: "추가" },
} satisfies FurtherTexts<typeof import("../../../scenes/portal-host")>;
