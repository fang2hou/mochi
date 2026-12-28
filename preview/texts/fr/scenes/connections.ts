import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    calendar: "Agenda",
    mail: "Messagerie",
    drive: "Stockage cloud",
    signIn: "Se reconnecter",
    connected: "Associé",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/connections")>;
