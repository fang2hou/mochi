import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    sizes: "Tailles",
    sizesNote:
      "itemWidth définit la largeur minimale d’un élément pour en aligner autant que l’espace le permet, et peek règle l’aperçu du suivant.",
    count: "Avec compteur",
    countNote:
      "CarouselCount affiche la position sous forme numérique lorsqu’il y a trop d’éléments pour des points.",
    controlled: "Contrôlé",
    controlledNote:
      "index et onIndexChange permettent de synchroniser le carrousel avec des vignettes ou des onglets.",
    single: "Un élément à la fois",
    singleNote:
      "Avec peek={0}, chaque élément occupe toute la largeur disponible.",
    few: "Tout tient à l’écran",
    fewNote:
      "Les boutons et les points disparaissent dès qu’il n’y a plus rien à faire défiler.",
    label: "Salles de réunion",
    rooms: ["Atelier", "Verrière", "Cèdre", "Patio", "Belvédère", "Sérénité"],
    floors: [
      "2e étage",
      "2e étage",
      "3e étage",
      "3e étage",
      "5e étage",
      "6e étage",
    ],
    steps: [
      "Créer votre espace",
      "Inviter votre équipe",
      "Planifier la première semaine",
    ],
    stepTexts: [
      "Choisissez un nom que vos collègues reconnaîtront tout de suite.",
      "Envoyez un lien d’invitation ou ajoutez votre équipe par e-mail.",
      "Placez vos réunions habituelles dans le calendrier.",
    ],
    stepsLabel: "Premiers pas",
    quotes: [
      "Le point hebdomadaire prend désormais dix minutes.",
      "Chacun voit immédiatement qui est d’astreinte.",
      "Nous n’échangeons plus des fichiers dans tous les sens.",
    ],
    people: ["Camille Laurent", "Thomas Moreau", "Chloé Lefèvre"],
    teams: [
      "Responsable des opérations",
      "Responsable support",
      "Designer produit",
    ],
    quotesLabel: "Témoignages",
    thumbs: "Miniatures",
    gallery: "Chemise en lin",
    views: ["Face", "Col", "Poignet", "Ourlet"],
  },
} satisfies FurtherTexts<typeof import("../../demos/carousel")>;
