import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    differences: "Comparer au choix actuel",
    differencesNote:
      "Calculez differences par rapport à l’option choisie pour que les écarts s’inversent à chaque sélection.",
    reasons: "Suggestions avec explication",
    reasonsNote:
      "La prop reason affiche l’icône de l’agent. Ne recommandez qu’une seule option à la fois.",
    gone: "Option épuisée",
    goneNote: "La prop gone retire une carte du choix en indiquant le motif.",
    locked: "Validé",
    train: "Train pour Nantes",
    arrives: "Arrivée à 11:59",
    arrivesLater: "Arrivée à 12:29",
    earlier: "30 min plus tôt",
    later: "30 min plus tard",
    cheaper: "−12 €",
    dearer: "+12 €",
    time: "Créneaux proposés",
    tuesday: "Mardi 26 janvier",
    wednesday: "Mercredi 27 janvier",
    best: "Tout le monde est libre, personne avant 9:00",
    straight: "Tout le monde est libre, Sarah enchaîne après une réunion",
    hotel: "Hôtel",
    pier: "Maison Verrière",
    pierNote: "À 12 min du client",
    chandler: "Villa Clairval",
    chandlerNote: "À 16 min du client",
    mill: "Quai 18",
    millNote: "À 25 min du client",
    soldOut: "Complet",
    millCheaper: "−30 €",
  },
} satisfies FurtherTexts<typeof import("../../demos/alternatives")>;
