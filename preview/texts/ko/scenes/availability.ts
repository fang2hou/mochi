import type { FurtherTexts } from "../../../src/define-texts";

export default { texts: { one: "지훈", other: "민수" } } satisfies FurtherTexts<
  typeof import("../../../scenes/availability")
>;
