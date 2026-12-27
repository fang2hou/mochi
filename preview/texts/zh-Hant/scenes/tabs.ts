import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "會議",
    plan: "議程",
    people: "成員",
    items: [
      ["10:00", "開場"],
      ["10:15", "試用展示"],
      ["11:00", "問答"],
    ],
    names: ["陳", "許", "黃"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/tabs")>;
