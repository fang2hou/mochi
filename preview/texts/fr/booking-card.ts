import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    ticket: "Billet de train",
    ticketNote:
      "from et to tracent le parcours. number et facts s’affichent sous la découpe, et la référence se copie en un clic.",
    hotel: "Réservation d’hôtel",
    held: "Pas encore réservé",
    heldNote:
      "L’état held sert pour une option posée mais pas encore confirmée.",
    cancelled: "Réservation annulée",
    train: "Train pour Nantes",
    date: "Mercredi 20 janvier",
    from: "Paris",
    to: "Nantes",
    trainName: "Train",
    trainValue: "Sillon 822",
    seat: "Place",
    seatValue: "Voiture 4, 12A",
    price: "58 €",
    number: "SL-48C7Q2",
    house: "Maison Verrière",
    nights: "Mercredi 20 janvier, 1 nuit",
    guests: "Personnes",
    guestsValue: "1 personne",
    breakfast: "Petit-déjeuner",
    breakfastValue: "Inclus",
    housePrice: "145 €",
    houseNumber: "MV-20714",
  },
} satisfies FurtherTexts<typeof import("../../demos/booking-card")>;
