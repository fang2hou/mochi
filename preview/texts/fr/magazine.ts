import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    exampleIndex: "Une avec rubriques",
    exampleStates: "Chargement, vide, échec",
    name: "Petites rues",
    topics: "Rubriques",
    city: "Ville",
    kitchen: "Cuisine",
    craft: "Artisanat",
    minutes: (n: number) => `${n} min de lecture`,
    back: "Tous les articles",
    showMore: "Plus d’articles",
    subscribe: "S’abonner",
    subscribed: "Abonné",
    letterTitle: "Un récit chaque dimanche",
    letterText: "Gratuit, et vous pouvez partir à tout moment.",
    email: "Adresse e-mail",
    emailHint: "name@example.com",
    emailWrong: "Saisissez une adresse comme name@example.com.",
    nightTitle: "La ville qui a baissé la lumière",
    nightLead:
      "Un petit port a tamisé ses réverbères le temps d’un hiver. Personne ne regrette les anciens.",
    nightBy: "Claire Vasseur",
    nightBy2: "Bastien Morel",
    breadTitle: "Le mardi, c’est jour de pain",
    breadLead: "Un seul four, quarante familles et une liste sur la porte.",
    breadBy: "Jeanne Delmas",
    ferryTitle: "Le bac de 6 h 10",
    ferryLead:
      "Les douze mêmes passagers traversent la baie ensemble chaque matin depuis neuf ans.",
    ferryBy: "Bastien Morel",
    chairTitle: "Une chaise à trois pieds",
    chairLead:
      "Façonner le quatrième prend un week-end et change votre regard sur les chaises.",
    chairBy: "Luc Perrot",
    tomatoTitle: "Des tomates au quatrième",
    tomatoLead:
      "Il suffit d’un seau, d’un mur plein sud et d’un voisin qui arrose en août.",
    tomatoBy: "Jeanne Delmas",
    yarnTitle: "Repriser un pull qu’on aime",
    yarnLead:
      "Choisissez une laine qui se voit. Une belle réparation n’a rien à cacher.",
    yarnBy: "Claire Vasseur",
    libraryTitle: "La bibliothèque ferme à 22 h",
    libraryLead:
      "Ce qui se passe dans la salle de lecture une fois les étudiants rentrés chez eux.",
    libraryBy: "Luc Perrot",
    kettleTitle: "La bouilloire de ma grand-mère",
    kettleLead:
      "Elle siffle faux, et trois cuisines ont refusé de s’en séparer.",
    kettleBy: "Jeanne Delmas",
    bridgeTitle: "Un pont rien que pour les vélos",
    bridgeLead:
      "Il fait gagner quatre minutes sur la route, mais tout le monde s’arrête au milieu.",
    bridgeBy: "Bastien Morel",
    knifeTitle: "Affûter avant de racheter",
    knifeLead:
      "Dix minutes au calme avec une pierre, un linge humide et un couteau émoussé.",
    knifeBy: "Luc Perrot",
    state: "État",
    stateLoading: "Chargement",
    stateEmpty: "Vide",
    stateFailed: "Échec",
    emptyTitle: "Aucun article d’artisanat",
    emptyText: "Le premier paraîtra dimanche.",
    showAll: "Tout afficher",
    failedTitle: "Impossible de charger les articles",
    failedText: "Vérifiez votre connexion et réessayez.",
    tryAgain: "Réessayer",
  },
} satisfies FurtherTexts<typeof import("../../demos/magazine")>;
