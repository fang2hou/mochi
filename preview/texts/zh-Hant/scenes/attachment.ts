import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { photo: "聚會合照.jpg", file: "場地報價單.pdf" },
} satisfies FurtherTexts<typeof import("../../../scenes/attachment")>;
