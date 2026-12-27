import type { FurtherTexts } from "../../src/define-texts";

export default {
  tripTexts: {
    title: "Déplacement professionnel",
    note: "Trains, hôtel et deux jours chez un client réunis en un seul trajet. Modifiez une étape, le reste suit.",
    ask: "Je vais chez Saveurs de l’Erdre à Nantes mercredi et jeudi prochains. Réunion mercredi à 13 h, visite de l’entrepôt jeudi à 10 h. Hôtel jusqu’à 160 € max, et pas de train avant 10 h si possible.",
    currency: "EUR",
    sign: "€",
    prices: {
      o1: 46,
      o2: 58,
      o3: 58,
      b1: 52,
      b2: 58,
      b3: 49,
      e1: 68,
      e2: 58,
      e3: 46,
      h1: 145,
      h2: 156,
      h3: 115,
    },
    fare: 2,
    places: { home: "Paris", away: "Nantes" },
    stops: {
      out: "Train pour Nantes",
      toCustomer: "Tram jusqu’à Saveurs de l’Erdre",
      meeting: "Réunion chez Saveurs de l’Erdre",
      toHotel: "Tram jusqu’à l’hôtel",
      hotel: "Hôtel",
      night: "Départ de l’hôtel",
      toTour: "Tram jusqu’à Saveurs de l’Erdre",
      tour: "Visite de l’entrepôt",
      toStation: "Tram jusqu’à la gare",
      back: "Train pour Paris",
    },
    trains: {
      o1: "Sillon 818",
      o2: "Sillon 822",
      o3: "Sillon 826",
      b1: "Sillon 857",
      b2: "Sillon 863",
      b3: "Sillon 869",
      e1: "Sillon 871",
      e2: "Sillon 875",
      e3: "Sillon 879",
    },
    hotels: {
      h1: { name: "Maison Verrière", note: "Petit-déjeuner inclus" },
      h2: { name: "Villa Clairval", note: "Petit-déjeuner inclus" },
      h3: { name: "Quai 18", note: "Sans petit-déjeuner" },
    },
    fromCustomer: (time) => `À ${time} du client`,
    arrives: (time) => `Arrivée à ${time}`,
    earlier: (time) => `${time} plus tôt`,
    later: (time) => `${time} plus tard`,
    samePrice: "Même prix",
    soldOut: "Complet",
    chooseOut: "Train pour Nantes",
    chooseHotel: "Hôtel",
    chooseBack: "Train pour Paris",
    tight: "Au moindre retard, vous arriverez après le début.",
    takeTrain: (time) => `Prendre plutôt celui de ${time}`,
    total: "Total",
    until: (rides) =>
      `Annulation gratuite jusqu’au lundi 18 janvier à 18:00. Inclut ${rides} de tram à régler sur place.`,
    book: (sum) => `Réserver les trains et l’hôtel pour ${sum}`,
    gone: (hotel) => `La dernière chambre chez ${hotel} vient de partir`,
    goneNote:
      "Rien n’a été réservé, pas même les trains. Voici l’adresse la plus proche de votre choix :",
    take: (hotel) => `Choisir ${hotel}`,
    change: (refund) =>
      `Annuler l’hôtel, changer le train : ${refund} remboursés`,
    changeNote:
      "Annule l’hôtel sans frais et avance votre billet retour à mercredi.",
    changed: "Modifié",
    booked: "Réservé",
    train: "Train",
    seat: "Place",
    seats: { out: "Voiture 4, 12A", back: "Voiture 6, 7D" },
    nights: "1 nuit, 1 personne",
    numbers: {
      out: "SL-48C7Q2",
      back: "SL-51F3KD",
      hotels: { h1: "MV-20714", h2: "VC-31852", h3: "QD-40967" },
      changed: "SL-60B8MX",
    },
    toCalendar: "Ajouter à l’agenda",
    inCalendar: "Ajouté à votre agenda",
    scripts: {
      "Je vais chez Saveurs de l’Erdre à Nantes mercredi et jeudi prochains. Réunion mercredi à 13 h, visite de l’entrepôt jeudi à 10 h. Hôtel jusqu’à 160 € max, et pas de train avant 10 h si possible.":
        {
          steps: [
            {
              plan: "Comparaison des trains sur les deux jours",
              result: "23 trains comparés",
              ms: 1900,
            },
            {
              plan: "Recherche d’un hôtel jusqu’à 160 €",
              result: "3 hôtels dans le budget",
              detail: "Tous les trois sont annulables sans frais.",
              ms: 1700,
            },
            {
              plan: "Calcul des trajets sur place",
              result: "5 trajets intermédiaires calés",
              ms: 1300,
            },
          ],
          text: "Les deux journées s’enchaînent bien. Seul l’aller jusqu’à la réunion est juste en partant après 10 h. Vous pouvez changer chaque train et l’hôtel directement sur le déroulé.",
          work: { kind: "trip" },
        },
      booked: {
        steps: [
          {
            plan: "Récupération des billets",
            result: "Billets récupérés",
            ms: 1200,
          },
        ],
        text: "Tout est réservé pour **{sum}**. Voici vos billets et la réservation d’hôtel.",
        work: {
          kind: "bookings",
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
        next: ["La visite est annulée. Je préfère rentrer mercredi soir."],
      },
      "La visite est annulée. Je préfère rentrer mercredi soir.": {
        steps: [
          {
            plan: "Vérification des conditions de modification",
            result: "L’hôtel et le train retour sont encore modifiables",
            ms: 1500,
          },
        ],
        text: "C’est faisable, et sans supplément. Sans la nuit sur place, voici ce que donne le trajet :",
        work: {
          kind: "trip",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
        },
      },
      changed: {
        steps: [
          {
            plan: "Modification des réservations",
            result: "Réservations mises à jour",
            ms: 1400,
          },
        ],
        text: "C’est fait. L’hôtel est annulé et **{refund}** seront recrédités sur votre carte sous cinq jours. Vous serez de retour mercredi à {home}.",
        work: {
          kind: "bookings",
          without: ["night"],
          given: { out: "{out}", back: "{back}", hotel: "{hotel}" },
          isResult: true,
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/trip-texts")>;
