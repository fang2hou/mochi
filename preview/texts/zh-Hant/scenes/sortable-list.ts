import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: ["早會問候", "介紹新同事", "吃蛋糕"],
} satisfies FurtherTexts<typeof import("../../../scenes/sortable-list")>;
