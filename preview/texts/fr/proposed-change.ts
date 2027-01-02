import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inText: "Une modification à la fois dans un texte",
    inTextNote:
      "Une seule proposition est ouverte ; les autres se limitent à un soulignement et à un repère en marge, sans gêner la lecture.",
    thanks:
      "Nous tenons à vous exprimer notre profonde gratitude pour la confiance que vous nous témoignez.",
    thanksAfter: "Merci de votre confiance.",
    thanksReason: "La même idée, avec des mots de tous les jours.",
    hours:
      "Dès le mois prochain, nos lignes restent ouvertes une heure de plus. Le samedi aussi, vous ",
    hoursWord: "avez la faculté de nous joindre par téléphone",
    hoursWordAfter: "pouvez nous appeler",
    hoursWordReason: "Plus proche de la langue parlée.",
    hoursEnd: ".",
    omitted:
      "Par ailleurs, faute de place, les raisons de ce changement ne sont pas exposées dans le présent avis.",
    omittedReason:
      "Il dit seulement qu’il ne dira rien : il ne manquera à personne.",
    left: (count: number) =>
      count === 1 ? "1 suggestion" : `${count} suggestions`,
    screen: "Voir dans un éditeur",
    basic: "Accepter ou garder tel quel",
    own: "Rédigé à la main",
    ownNote:
      "Avec own, un passage écrit par l’utilisateur n’est remplacé que s’il valide cette modification précise.",
    words: "Mot à mot ou valeur entière",
    wordsNote:
      "Les mots sont comparés un par un ; whole remplace la valeur d’un seul bloc.",
    added: "Ajouts et suppressions",
    together: "Plusieurs modifications liées",
    togetherNote: "La barre liste chaque endroit touché et le résultat obtenu.",
    before: "L’atelier a lieu mardi à 9 h en salle 4.",
    after: "L’atelier a lieu jeudi à 9 h en salle 4.",
    reason: "Deux participants sont absents mardi.",
    ownBefore: "Apportez votre tasse, nous avons du bon café.",
    ownAfter: "Le café et les tasses sont fournis sur place.",
    ownReason: "La nouvelle salle dispose d’une cuisine.",
    price: "1 200 €",
    priceAfter: "980 €",
    lunch: "Le déjeuner est compris.",
    taxi: "Les taxis sont réservés à l’avance.",
    title: "Décaler à jeudi",
    date: "Date",
    invitation: "Invitation",
    dateBefore: "Mardi 9 mars",
    dateAfter: "Jeudi 11 mars",
    invitationBefore: "Merci de répondre avant vendredi.",
    invitationAfter: "Merci de répondre avant lundi.",
    outcome: "Tout le monde est disponible",
  },
} satisfies FurtherTexts<typeof import("../../demos/proposed-change")>;
