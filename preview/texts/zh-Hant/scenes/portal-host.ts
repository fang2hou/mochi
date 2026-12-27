import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    rest: "休息一下",
    later: ["5 分鐘", "10 分鐘"],
    more: "延長",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/portal-host")>;
