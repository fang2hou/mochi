import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { one: "Sarah", other: "Thomas" },
} satisfies FurtherTexts<typeof import("../../../scenes/availability")>;
