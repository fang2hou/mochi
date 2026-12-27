import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "택배",
    packed: "준비 완료",
    way: "배송 중",
    there: "도착",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/parcel-track")>;
