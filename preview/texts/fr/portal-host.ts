import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    pip: "Fenêtre Picture-in-Picture",
    follows: "Dans une iframe",
    followsNote:
      "Les superpositions ouvertes dans une iframe s’affichent d’elles-mêmes dans son document, sans PortalHost.",
    pipNote:
      "Entourez le contenu de la fenêtre flottante avec PortalHost pour que menus, infobulles et boîtes de dialogue s’y ouvrent.",
    elapsed: "Temps écoulé",
    elapsedText: "La réunion a commencé il y a 24 minutes.",
    end: "Terminer",
    endTitle: "Terminer la réunion ?",
    endText: "L’enregistrement sera arrêté.",
    back: "Retour",
    endIt: "Terminer",
    actions: "Actions",
    write: "Prendre une note",
    later: "Suivre plus tard",
    inWindow: "S’ouvre dans cette fenêtre",
    hint: "Info",
    other: "Document de l’iframe",
    openPip: "Détacher la fenêtre",
    closePip: "Ramener dans la page",
    away: "Affiché dans la fenêtre flottante",
    missing:
      "Ce navigateur ne prend pas en charge Document Picture-in-Picture.",
  },
} satisfies FurtherTexts<typeof import("../../demos/portal-host")>;
