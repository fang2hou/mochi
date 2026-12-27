import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    sizeTitle: "Tailles",
    readOnly: "Lecture seule",
    withText: "Avec libellé",
    sizes: "Tailles et états",
    sizesNote: "",
    notices: "Notifications",
    disabled: "Désactivé",
    scene: "Paramètres de réunion",
    transcript: "Transcription en direct",
    transcriptNote: "Retranscrit les échanges en temps réel",
    mail: "Résumé par e-mail",
    mailNote: "Envoie l’essentiel dès la fin de la réunion",
    share: "Partage externe",
    shareNote: "Disponible après activation par un administrateur",
  },
} satisfies FurtherTexts<typeof import("../../demos/switch")>;
