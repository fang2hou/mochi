import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    before: "Avant l’envoi de l’invitation",
    beforeNote:
      "Les personnes disponibles restent discrètes ; seuls les états busy, off et night ressortent.",
    answers: "Réponses au fil de l’eau",
    answersNote: "Les changements d’état sont annoncés par le lecteur d’écran.",
    note: "Réponse accompagnée d’un mot",
    noteNote: "La prop note remplace la ville et l’heure locale.",
    again: "Redemander",
    priya: "Camille Laurent",
    grace: "Sarah Benali",
    daniel: "Thomas Moreau",
    mateo: "Julien Pelletier",
    here: "Paris",
    london: "Nouméa",
    tokyo: "Montréal",
    hereTime: "mar. 13:00",
    londonTime: "mar. 23:00",
    tokyoTime: "mar. 07:00",
    leaves: "Je devrai partir au bout d’une demi-heure",
  },
} satisfies FurtherTexts<typeof import("../../demos/attendee-list")>;
