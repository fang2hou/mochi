import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    inbox: "Réception",
    today: "Aujourd’hui",
    minutes: "Comptes rendus",
    members: "Membres",
    starred: "Favoris",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/sidebar")>;
