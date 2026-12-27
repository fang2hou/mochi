import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Citation dans le texte",
    list: "Liste des sources",
    scene: "Réponse avec sources",
    sceneNote:
      "Survolez ou donnez le focus au numéro pour prévisualiser l’extrait correspondant.",
    first:
      "Vous pouvez reporter jusqu’à cinq jours de congés payés non pris sur l’année suivante",
    second: ". Ces jours doivent être posés avant le 31 mars",
    third:
      ". Faites valider votre demande avant le 19 décembre pour qu’ils apparaissent sur le solde de janvier",
    end: ".",
    sources: [
      {
        title: "Règles de congés, article 4",
        place: "Livret d’accueil",
        excerpt:
          "Chaque salarié peut reporter au maximum cinq jours ouvrés de congés annuels non pris.",
        href: "#source",
      },
      {
        title: "Jusqu’à quand utiliser ses congés reportés ?",
        place: "Questions-réponses RH",
        excerpt:
          "Les jours reportés sont perdus s’ils ne sont pas pris au plus tard le 31 mars.",
        href: "#source",
      },
      {
        title: "Clôture des congés 2026",
        place: "Actualités internes",
        excerpt:
          "Les demandes validées avant le 19 décembre figurent sur le compteur de janvier.",
      },
    ],
  },
} satisfies FurtherTexts<typeof import("../../demos/citation")>;
