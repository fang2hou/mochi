import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["預訂飯店", "購買車票"],
} satisfies FurtherTexts<typeof import("../../../scenes/sub-agent")>;
