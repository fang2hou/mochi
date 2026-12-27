import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    sizes: "Tailles",
    tones: "Teintes",
    tonesNote:
      "Le point indique la teinte ; un badge affiche uniquement un état, tandis que Chip sert aux étiquettes et Button aux actions.",
    draft: "Brouillon",
    selected: "Sélectionné",
    done: "Terminé",
    check: "À relire",
    expired: "Expiré",
    ai: "Suggestion IA",
    withIcon: "Avec icône",
    withIconNote:
      "Une icône à la place du point prend la couleur de la teinte.",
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
    numberOnly: "Nombre seul",
    unread: "Non lus",
  },
} satisfies FurtherTexts<typeof import("../../demos/badge")>;
