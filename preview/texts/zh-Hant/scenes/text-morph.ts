import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { sales: "本月營收", before: "NT$421,800", after: "NT$438,650" },
} satisfies FurtherTexts<typeof import("../../../scenes/text-morph")>;
