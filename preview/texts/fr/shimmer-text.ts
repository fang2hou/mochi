import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    basicNote: "",
    grounds: "Surfaces",
    groundsNote:
      "Le reflet s’adapte automatiquement aux surfaces claires et sombres.",
    quiet: "Texte atténué",
    dark: "Fond sombre",
    thinking: "Réflexion",
    reading: "Lecture des fichiers",
    writing: "Rédaction de la réponse",
    checking: "Vérification des chiffres",
    lines: "Sur plusieurs lignes",
    linesNote: "Un seul reflet parcourt l’ensemble des lignes en même temps.",
    paragraph:
      "Comparaison du compte rendu de la semaine dernière avec les trois devis de l’équipe commerciale. Les écarts principaux apparaissent en tête, suivis du détail complet.",
    large: "Grand titre",
    heading: "Préparation du budget du prochain trimestre",
    slow: "Vitesse personnalisée",
    wide: "Reflet plus large",
    colour: "Couleur personnalisée",
    cssNote:
      "Définissez la variable CSS sur le composant ou sur un conteneur parent.",
    end: "Fin du traitement",
    endNote:
      "Le reflet s’estompe une fois la tâche terminée et reste désactivé si la réduction des animations est active.",
    comparing: "Comparaison des devis",
    compared: "Devis comparés",
    start: "Relancer",
    stop: "Arrêter",
  },
} satisfies FurtherTexts<typeof import("../../demos/shimmer-text")>;
