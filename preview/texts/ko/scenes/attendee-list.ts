import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { one: "김서연", other: "박지훈", third: "정현우" },
} satisfies FurtherTexts<typeof import("../../../scenes/attendee-list")>;
