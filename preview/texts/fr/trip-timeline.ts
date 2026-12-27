import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Une journée en déplacement",
    basicNote:
      "Donnez seulement le début et la fin de chaque étape : les durées et les temps libres sont calculés.",
    tight: "Correspondance trop courte",
    tightNote:
      "En dessous de tightMinutes entre deux étapes, le trait s’affine et le warning de l’étape suivante s’affiche.",
    choose: "Changer de train sur place",
    chooseNote:
      "Le contenu passé dans children s’ouvre sous l’étape. Gardez le même id quand l’horaire change pour qu’elle se replace.",
    nights: "Deux jours avec une nuit sur place",
    nightsNote: "La prop opens prolonge la nuit d’un jour sur l’autre.",
    day: "Mercredi 20 janvier",
    nextDay: "Jeudi 21 janvier",
    out: "Train pour Nantes",
    outNote: "Sillon 822",
    lateNote: "Sillon 826",
    ride: "Tram jusqu’à Saveurs de l’Erdre",
    meeting: "Réunion chez Saveurs de l’Erdre",
    home: "Train pour Paris",
    homeNote: "Sillon 875",
    flight: "Vol pour Lyon",
    flightNote: "Air Méridien 208, terminal 1",
    connection: "Vol pour Bastia",
    connectionNote: "Air Méridien 31, terminal 2",
    warning: "Rien que pour changer de terminal, comptez 15 minutes à pied.",
    other: "Voir les vols suivants",
    trains: "Train pour Nantes",
    earlier: "30 min plus tôt",
    later: "30 min plus tard",
    same: "Même prix",
    price: "58 €",
    hotel: "Maison Verrière",
    hotelNote: "Petit-déjeuner inclus",
    hotelPrice: "145 €",
    checkout: "Départ de l’hôtel",
  },
} satisfies FurtherTexts<typeof import("../../demos/trip-timeline")>;
