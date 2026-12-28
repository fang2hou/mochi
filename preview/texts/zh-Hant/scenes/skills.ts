import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { report: "每週報告", invoices: "請款單核對", travel: "出差申請" },
} satisfies FurtherTexts<typeof import("../../../scenes/skills")>;
