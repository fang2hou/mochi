import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Trouver un créneau à plusieurs",
    basicNote:
      "Cliquez, tracez une plage ou déplacez le créneau choisi : il se cale sur 15 minutes et se déplace aussi aux flèches.",
    length: "Durée de la réunion",
    lengthNote:
      "Seules les plages libres pendant toute la durée minutes restent ouvertes.",
    zone: "Participant sur un autre fuseau",
    zoneNote:
      "zone affiche une seconde colonne d’heures avec la nuit en sombre. Marquez les heures hors travail avec away.",
    loading: "Pendant le chargement des agendas",
    loadingNote:
      "Une personne en état loading n’est pas comptée tant que son agenda n’est pas chargé.",
    read: "Lecture seule",
    readNote: "Sans onValueChange, aucun créneau ne peut être sélectionné.",
    minutes: "Durée",
    half: "30 min",
    hour: "1 h",
    anna: "Sarah",
    ben: "Thomas",
    far: "Julien",
    farPlace: "MTL",
  },
} satisfies FurtherTexts<typeof import("../../demos/availability")>;
