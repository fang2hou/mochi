import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    vertical: "Vertical",
    withText: "Avec libellé",
    twelve: "12 éléments",
    updated: "Modifié à 14 h 32",
    name: "Lucas Bernard",
    day: "7 déc.",
    scene: "Séparateur de connexion",
    sceneNote: "",
    email: "Continuer par e-mail",
    or: "ou",
    company: "Connexion SSO",
  },
} satisfies FurtherTexts<typeof import("../../demos/separator")>;
