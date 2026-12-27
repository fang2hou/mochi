import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { one: "陳雅婷", other: "林冠宇", third: "周子軒" },
} satisfies FurtherTexts<typeof import("../../../scenes/attendee-list")>;
