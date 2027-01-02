import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Question unique",
    basicNote:
      "Avec une seule question, le choix est envoyé aussitôt sans passer par un écran de relecture.",
    multiple: "Choix multiples",
    text: "Réponse libre",
    several: "Plusieurs étapes",
    severalNote:
      "Les questions défilent une par une et un récapitulatif permet de vérifier les réponses avant envoi.",
    filled: "Réponses préremplies",
    filledNote:
      "Préremplissez les réponses connues via defaultAnswers pour ne laisser que la relecture et l’envoi.",
    earlier: "Réponses précédentes",
    earlierNote:
      "Transmettez les réponses enregistrées à answers pour afficher leur résumé à la réouverture d’une conversation.",
    only: "Choix fermés",
    onlyNote:
      "Masquez la ligne de saisie libre lorsque la réponse doit obligatoirement figurer parmi les options.",
    closed: "Répondu dans le fil",
    closedNote:
      "Si l’utilisateur répond directement dans la zone de message en dessous, le questionnaire se ferme.",
    again: "Rejouer",
    format: "Quel format de document vous faut-il ?",
    page: "Synthèse d’une page",
    slides: "Support de présentation pour la réunion",
    full: "Rapport complet avec sources",
    transport: "Comment souhaitez-vous aller à Lyon ?",
    transportNote: "La réunion commence jeudi à 13 h.",
    morning: "TGV du matin",
    morningNote: "Départ à 7 h 04, arrivée à 9 h 04.",
    evening: "TGV la veille au soir",
    eveningNote: "Ajoute une nuit d’hôtel.",
    plane: "Vol du matin",
    hotel: "Que doit proposer l’hôtel ?",
    hotelMore: "Autre souhait, par ex. une salle de sport",
    near: "À pied du lieu de réunion",
    breakfast: "Petit-déjeuner inclus",
    quiet: "Une chambre au calme pour travailler",
    wishes: "Autre chose à prendre en compte ?",
    wishesExample: "Par exemple, retour à Paris vendredi avant 15 h",
    terms: "Dois-je réserver cet hôtel ?",
    termsNote: "Ce tarif n’est ni échangeable ni remboursable.",
    yes: "Accepter les conditions et réserver",
    no: "Ne pas réserver",
    gym: "Une salle de sport ouverte tôt",
    message:
      "Finalement je participe à distance, inutile de réserver le déplacement.",
  },
} satisfies FurtherTexts<typeof import("../../demos/questionnaire")>;
