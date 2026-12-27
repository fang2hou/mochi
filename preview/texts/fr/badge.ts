import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    sizes: "Tailles",
    tones: "Teintes",
    tonesNote:
      "Un badge indique un état en lecture seule ; utilisez Chip pour des étiquettes et Button pour une action.",
    draft: "Brouillon",
    selected: "Sélectionné",
    done: "Terminé",
    check: "À relire",
    expired: "Expiré",
    failed: "Échec",
    ai: "Suggestion IA",
    withIcon: "Avec icône",
    withIconNote: "",
    saved: "Enregistré",
    left3: "3 restants",
    recording: "Enregistrement",
    scene: "Dans une liste",
    sceneNote:
      "Placez le badge d’état à l’extrémité droite de la ligne pour faciliter le balayage visuel.",
    task1: "Vérifier les montants du devis",
    task2: "Fixer la date du prochain point",
    task3: "Envoyer le calendrier de lancement",
    overdue: "2 j de retard",
  },
} satisfies FurtherTexts<typeof import("../../demos/badge")>;
