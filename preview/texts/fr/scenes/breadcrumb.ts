import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    home: "Accueil",
    levels: ["Ventes", "Clients", "2026"],
    page: "Salon",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/breadcrumb")>;
