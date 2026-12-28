import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    exampleTalk: "Commentaires avec réponses",
    exampleStates: "Vide, non publié, fermé",
    comments: "Commentaires",
    sort: "Tri",
    newest: "Plus récents",
    liked: "Plus aimés",
    write: "Écrire un commentaire",
    writeHint: "Et chez vous, comment ça se passe ?",
    post: "Publier",
    posting: "Publication",
    reply: "Répondre",
    replyTo: (name: string) => `Répondre à ${name}`,
    cancel: "Annuler",
    like: "J’aime",
    author: "Autrice",
    delete: "Supprimer",
    deleted: "Commentaire supprimé",
    undo: "Annuler",
    me: "Camille Aubert",
    by1: "Henri Chabert",
    text1:
      "Notre village l’a fait il y a deux ans. Ce qu’on ne vous dit pas : on recommence à saluer les gens à la voix.",
    nora: "Claire Vasseur",
    answer1:
      "J’aurais aimé le savoir en écrivant l’article. Je peux vous citer dans la suite ?",
    answer2: "Avec plaisir. Passez en novembre, c’est le meilleur moment.",
    by2: "Nadia Benali",
    text2:
      "La commune a mesuré le bruit aussi ? J’ai lu qu’on roule moins vite dans les rues plus sombres.",
    answer3: "Non, mais les conducteurs de car disent la même chose.",
    by3: "Léo Mercier",
    text3:
      "Quatre cents étoiles et puis le car repart. C’est toute mon enfance en une phrase.",
    state: "État",
    stateEmpty: "Vide",
    stateFailed: "Non publié",
    stateClosed: "Fermé",
    emptyTitle: "Aucun commentaire pour l’instant",
    emptyText: "Dites aux auteurs ce que ce récit vous inspire.",
    failedBadge: "Non publié",
    tryAgain: "Réessayer",
    closed: "Commentaires fermés depuis le 27 décembre",
  },
} satisfies FurtherTexts<typeof import("../../demos/comments")>;
