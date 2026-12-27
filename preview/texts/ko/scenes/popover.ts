import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { bell: "알림", quiet: "방해 금지", until: "오후 6시까지" },
} satisfies FurtherTexts<typeof import("../../../scenes/popover")>;
