import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    name: "Camille Moreau",
    welcome: "Bon retour, Camille",
    signIn: "Connexion",
  },
} satisfies FurtherTexts<typeof import("../../../scenes/sign-in")>;
