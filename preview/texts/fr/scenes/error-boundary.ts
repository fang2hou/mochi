import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    today: "Aujourd’hui",
    time: "14:00",
    what: "Dentiste",
    retry: "Réessayer",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/error-boundary")>;
