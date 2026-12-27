import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    label: "Colis",
    packed: "Préparé",
    way: "En route",
    there: "Livré",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/parcel-track")>;
