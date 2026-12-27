import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote:
      "Utilisez Chip pour des catégories, attributs ou filtres actifs, et Badge pour un état court.",
    tones: "Teintes",
    before: "Avant la réunion",
    guests: "Participants",
    client: "Client",
    logged: "Enregistré",
    unsaved: "Non enregistré",
    three: "3 points",
    ai: "Suggestion IA",
    deeper: "Sur fond teinté",
    leading: "Icône en tête",
    loggedAt: "Enregistré à 14 h 32",
    trailing: "Élément en fin",
    name: "Clara Moreau",
    scene: "État d’enregistrement",
    sceneNote: "Cliquez sur le titre du document pour faire défiler les états.",
    title: "Bilan d’activité T4",
    editing: "Modification",
    saving: "Enregistrement",
    saved: "Enregistré",
  },
} satisfies FurtherTexts<typeof import("../../demos/chip")>;
