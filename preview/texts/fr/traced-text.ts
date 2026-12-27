import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    sources: "Relier une phrase à sa source",
    sourcesNote:
      "Cliquez sur une phrase pour suivre le fil jusqu’aux mots sur lesquels elle s’appuie.",
    assumed: "Hypothèses sans source",
    assumedNote:
      "Un point sans source est signalé comme tel, avec la raison qui l’explique.",
    flag: "Repère personnalisé",
    change: "Répercussions d’un changement",
    changeNote:
      "Passez à change les identifiants de tous les passages touchés, en commençant par celui d’où part la modification.",
    opening: "Le café ouvre le 3 juin, deux semaines avant les vacances d’été.",
    seats: "Il peut accueillir 40 personnes, dont 16 en terrasse.",
    minutes: "Réunion de chantier",
    minute: "12:40",
    openingBefore: "Si la cuisine est livrée à temps, ",
    openingWords: "on peut ouvrir deux semaines avant les vacances d’été",
    openingAfter: ", pas avant.",
    plan: "Plan d’aménagement",
    page: "Page 2",
    seatsBefore: "24 couverts en salle, ",
    seatsWords: "16 en terrasse",
    seatsAfter: ", tous sous le store.",
    hours: "Nous sommes ouverts de 8 h à 18 h.",
    hoursWhy:
      "Aucun horaire n’a été mentionné. Ce sont ceux de votre autre café.",
    confirm: "Confirmer",
    permit: "L’autorisation de terrasse est valable jusqu’en octobre.",
    expired: "Périmé",
    permitWhy: "Une nouvelle autorisation est arrivée la semaine dernière.",
    start: "Les travaux démarrent le 10 mai.",
    kitchen: "La cuisine est livrée le 24 mai.",
    open: "Ouverture le 3 juin.",
    show: "Voir ce qui décale",
    hide: "Masquer",
  },
} satisfies FurtherTexts<typeof import("../../demos/traced-text")>;
