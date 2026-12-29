import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    atRest: "Au repos",
    workingTitle: "En cours",
    doneTitle: "Terminé",
    failedTitle: "Échec",
    failedNote:
      "Annonce l’échec aux lecteurs d’écran et permet de réessayer aussitôt.",
    notSaved: "Impossible d’enregistrer",
    thinking: "Points d’attente",
    check: "Coche animée",
    states: "États",
    statesNote:
      "Le bouton conserve la même largeur au repos, pendant l’action et une fois terminé, sans décaler ses voisins.",
    saveChanges: "Enregistrer",
    copy: "Copier",
    rewrite: "Reformuler",
    alone: "Seuls",
    drafting: "Rédaction",
    working: "En cours",
    again: "Rejouer",
    scene: "Actions asynchrones",
    sceneNote:
      "Cliquez sur un bouton pour voir le spinner, la coche et l’impulsion de bordure en fin d’action.",
    saving: "Enregistrement",
    saved: "Enregistré",
    copyMinutes: "Copier les notes",
    copying: "Copie",
    copied: "Copié",
    summarise: "Résumer",
    writing: "Synthèse",
    written: "Terminé",
  },
} satisfies FurtherTexts<typeof import("../../demos/feedback")>;
