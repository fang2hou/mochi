import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote: "Passez current pour marquer l’entrée active.",
    grouped: "Groupes",
    counted: "Avec compteurs",
    framed: "En-tête et pied",
    searched: "Avec recherche",
    narrowNote:
      "Sous le seuil breakpoint, la barre latérale passe en tiroir et se ferme dès qu’une page est choisie.",
    hiding: "Repli et redimensionnement",
    hidingNote:
      "Ajoutez collapsible pour replier la barre via le déclencheur ou Cmd+B, et resizable pour étirer son bord à la souris.",
    whole: "Mise en page complète",
    wholeNote:
      "Passez storageKey pour mémoriser la largeur et l’état replié d’une visite à l’autre.",
    narrow: "Écran étroit",
    navigation: "Notes",
    notes: "Notes",
    search: "Rechercher",
    none: "Aucun résultat",
    person: "Camille Laurent",
    page: "La page sélectionnée s’affiche ici.",
    mine: "À moi",
    team: "Équipe",
    more: "Plus",
    inbox: "Réception",
    today: "Aujourd’hui",
    drafts: "Brouillons",
    starred: "Favoris",
    minutes: "Comptes rendus",
    members: "Membres",
    archive: "Archives",
    settings: "Paramètres",
  },
} satisfies FurtherTexts<typeof import("../../demos/sidebar")>;
