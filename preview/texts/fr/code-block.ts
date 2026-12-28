import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    longCommand: "Commande longue",
    file: "Avec nom de fichier",
    fileNote:
      "Les lignes longues défilent à l’horizontale sans retour à la ligne.",
    painted: "Coloration syntaxique",
    paintedNote:
      "Appliquez votre propre coloration syntaxique et passez les nœuds obtenus en children.",
    long: "Nombre maximal de lignes",
    longNote: "Au-delà de maxRows, le contenu défile verticalement.",
    command: "Commande sur une ligne",
    commandNote:
      "Une commande longue reste sur une seule ligne et défile horizontalement.",
    query: "factures-echues.sql",
    comment:
      "-- Factures échues depuis plus de 30 jours, montants décroissants",
    versions: "Plusieurs langages",
    versionsNote:
      "Le bloc garde la hauteur de sa version la plus longue pour éviter tout décalage de mise en page.",
    managers: "Gestionnaires de paquets",
    managersNote:
      "Les blocs partageant la même storageKey synchronisent et mémorisent le choix.",
  },
} satisfies FurtherTexts<typeof import("../../demos/code-block")>;
