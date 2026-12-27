import type { FurtherTexts } from "../../../src/define-texts";

export default { texts: { one: "冠宇", other: "哲維" } } satisfies FurtherTexts<
  typeof import("../../../scenes/availability")
>;
