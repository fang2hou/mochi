import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: [
    ["Plan de l’an prochain", "Emma, ce matin"],
    ["Déménagement bureaux", "Hier"],
    ["Supports de formation", "5 décembre"],
    ["Nouveau plan de salle", "1er décembre"],
  ],
} satisfies FurtherTexts<typeof import("../../../scenes/list")>;
