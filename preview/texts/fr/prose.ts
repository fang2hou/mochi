import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    article: "Article",
    articleNote:
      "Les éléments HTML courants reçoivent leur style de Prose, si bien que la sortie d’un moteur Markdown n’a besoin d’aucune classe.",
    answer: "Réponse dans une discussion",
    answerNote:
      'MessageContent reprend la même mise en forme avec size="compact".',
    blocks: "Tableau et code",
    blocksNote:
      "ProseTable défile horizontalement lorsqu’un tableau large manque de place.",
    notes: "Notes de bas de page",
    notesNote:
      "Le numéro mène à la note qui s’éclaire, et la flèche ramène au texte.",
    sizes: "Tailles",
    title: "Des réunions qui finissent à l’heure",
    lead: "La plupart des réunions s’éternisent parce que personne n’a défini à quoi elles servent.",
    h1: "Décider avant d’inviter",
    p1: "Écrivez en une phrase ce qui aura changé à la sortie. Si vous n’y arrivez pas, envoyez plutôt un message.",
    listTitle: "Chaque invitation précise",
    points: [
      "ce qui doit être tranché",
      "qui prend la décision",
      "ce qu’il faut lire à l’avance",
    ],
    quote:
      "Nous avons réduit notre point hebdomadaire de soixante à vingt minutes, et le reste ne manque à personne.",
    quoteBy: "Camille Moreau, directrice des opérations",
    h2: "Commencer par le point le plus difficile",
    p2Start: "Les dix premières minutes sont ",
    p2Strong: "celles où l’attention est la plus vive",
    p2End:
      ", si bien que la question qui demande tout le monde passe en premier. Ce qui ne concerne que deux personnes attend que les autres soient partis.",
    steps: [
      "Formulez la question en suspens.",
      "Laissez chacun s’exprimer une fois.",
      "Notez la décision avec un nom et une date.",
    ],
    figure: "Durée moyenne d’une réunion hebdomadaire en minutes",
    months: ["Janvier", "Février", "Mars"],
    answerStart: "Vous avez ",
    answerStrong: "trois après-midis libres",
    answerEnd:
      " la semaine prochaine. Le mardi convient le mieux à tout le monde :",
    answerPoints: [
      "Mardi, de 14 h à 16 h, les six personnes sont libres",
      "Jeudi, de 15 h à 17 h, une personne est absente",
    ],
    answerLast: "Voulez-vous que je réserve la salle pour mardi ?",
    tableIntro: "Chaque offre comporte ses propres limites.",
    plan: "Offre",
    people: "Membres",
    storage: "Stockage",
    price: "Par mois",
    plans: ["Découverte", "Équipe", "Entreprise"],
    counts: ["5", "50", "Illimité"],
    space: ["10 Go", "200 Go", "2 To"],
    prices: ["0 €", "12 €", "29 €"],
    codeIntro: "Pour définir la limite depuis un script :",
    notesText:
      "Une courte pause toutes les cinquante minutes maintient l’attention",
    notesMore: ", et marcher quelques pas fonctionne mieux qu’un café",
    note1: "Enquête menée auprès de 214 salariés au printemps 2026.",
    note2: "Mesure interne réalisée sur six semaines.",
    back: "Retour au texte",
    sources: "Citations",
    sourcesNote:
      "ProseCitations transforme chaque [1] du texte en citation, y compris dans le rendu d’un moteur Markdown.",
    place: "Intranet de l’entreprise",
  },
} satisfies FurtherTexts<typeof import("../../demos/prose")>;
