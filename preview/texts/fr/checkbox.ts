import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    checked: "Cochée",
    mixed: "Indéterminée",
    withDescription: "Avec description",
    disabledText: "Désactivée avec libellé",
    statesNote: "",
    invalid: "Invalide",
    disabled: "Désactivée",
    choose: "Sélectionner",
    all: "Tout sélectionner",
    agree: "J’accepte",
    withText: "Avec libellé",
    withTextNote: "Le libellé est cliquable au même titre que la case.",
    before: "Me prévenir avant la réunion",
    beforeNote: "10 minutes avant, par e-mail et dans l’application",
    others: "Prévenir tous les participants",
    keep: "Conserver l’enregistrement",
    scene: "Tout sélectionner",
    sceneNote:
      "La case d’en-tête bascule toute la liste et affiche un état indéterminé en cas de sélection partielle.",
    contents: "Tout sélectionner",
    points: "Points clés",
    page1: "1 page",
    decisions: "Décisions et actions à suivre",
    page2: "2 pages",
    transcript: "Transcription",
    page24: "24 pages",
  },
} satisfies FurtherTexts<typeof import("../../demos/checkbox")>;
