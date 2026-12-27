import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    ask: "要帶什麼點心？",
    one: "甜甜圈",
    other: "水果",
    own: "其他…",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/questionnaire")>;
