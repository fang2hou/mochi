import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "包裹",
    packed: "已包裝",
    way: "配送中",
    there: "已送達",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/parcel-track")>;
