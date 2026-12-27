import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    withText: "Prérempli",
    sizes: "Tailles",
    sizesNote: "",
    quarter: "trimestre",
    disabled: "Désactivé",
    scene: "Filtrer une liste",
    sceneNote: "Appuyez sur Échap pour vider la recherche.",
    search: "Rechercher un membre",
    byName: "Rechercher par nom",
    none: "Aucun membre trouvé",
    person1: "Claire Moreau",
    person2: "Thomas Laurent",
    person3: "Inès Bernard",
    person4: "Lucas Petit",
    person5: "Aminata Diallo",
    person6: "Julien Garnier",
  },
} satisfies FurtherTexts<typeof import("../../demos/search-field")>;
