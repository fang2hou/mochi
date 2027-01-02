import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    example: "Corriger une remise et la valider",
    exampleReviewing: "Relire les modifications une à une",
    project: "Réservation de chambres d’hôtes",
    wish: "Pour 3 nuits, la remise membre dépasse de 2 centimes celle du reçu de la réception. Il faudrait 44,41 € et non 44,43 €. Peux-tu corriger ça ?",
    plan: [
      "Trouver où la remise est arrondie",
      "Arrondir une seule fois, pour tout le séjour",
      "Tester avec les montants du reçu",
      "Mettre à jour le tableau des prix et la doc",
    ],
    steps: {
      read: "price.ts lu",
      find: "« discount » trouvé dans 4 fichiers",
      round: "Arrondi modifié dans price.ts",
      check: "Montant attendu aligné sur le reçu",
      fail: "Tests lancés, 1 échec",
      again: "price.ts arrondit maintenant vers le bas",
      cases: "Test ajouté pour 1 à 3 nuits",
      pass: "Tests lancés, tous réussis",
      row: "Ligne de remise ajoutée au tableau des prix",
      columns: "Tableau des prix ramené à deux colonnes",
      note: "README mis à jour",
    },
    doing: {
      read: "Lecture de price.ts",
      find: "Recherche de « discount »",
      round: "Modification de price.ts",
      check: "Modification du montant attendu",
      fail: "Tests en cours",
      again: "Nouvelle modification de price.ts",
      cases: "Ajout d’un test",
      pass: "Tests en cours",
      row: "Modification du tableau des prix",
      columns: "Modification des colonnes du tableau",
      note: "Modification du README",
    },
    byHand: {
      fail: "Calcul refait à la main, encore 1 centime de trop",
      pass: "Calcul refait à la main, identique au reçu",
    },
    running: "Travail en cours",
    ran: (count: number) => `${count} étapes terminées`,
    step: (step: number) => `Étape ${step}`,
    changes: {
      round: {
        label: "Un seul arrondi",
        reason:
          "Chaque nuit était arrondie à part, soit 2 centimes de trop au total. Le total est maintenant arrondi une seule fois, vers le bas, comme sur le reçu.",
        first: "Arrondit le total une seule fois, au centime le plus proche.",
        outcome: "44,42 € pour 3 nuits : le test a échoué",
        outcomeByHand: "44,42 € pour 3 nuits : encore 1 centime de trop",
        redone:
          "Arrondit vers le bas là où le total est calculé, sans fonction à part.",
      },
      check: {
        label: "Montant attendu",
        reason: "Ce test prenait le résultat erroné pour le bon montant.",
      },
      cases: {
        label: "Test pour 1 à 3 nuits",
        reason:
          "Vérifie que la remise correspond au reçu au centime près, quel que soit le nombre de nuits.",
        redone:
          "Couvre aussi 7 nuits, pour vérifier également les longs séjours.",
      },
      row: {
        label: "Ligne de remise",
        reason:
          "Il n’y a plus de remise par nuit : elle a donc sa ligne au-dessus du total.",
        redone: "La ligne indique maintenant le pourcentage.",
      },
      columns: {
        label: "Largeur des colonnes",
        reason:
          "La colonne des remises a disparu, la grille convient aux deux qui restent.",
      },
      note: {
        label: "README",
        reason: "Il disait encore que chaque nuit est arrondie à part.",
      },
    },
    leave: "Puis-je lancer les tests de price.test.ts ?",
    answer:
      "Il y a 6 modifications. La remise pour 3 nuits est maintenant de 44,41 €, comme sur le reçu.",
    answerByHand:
      "Il y a 6 modifications. D’après mon calcul, la remise pour 3 nuits est de 44,41 €, mais je n’ai pas lancé les tests.",
    chat: "Agent",
    askAgent: "Demander à l’agent",
    placeholder: "Que faut-il changer ?",
    onlyHere:
      "Choisissez une modification, puis demandez une autre version : je ne referai que celle-là.",
    asked: (label: string, why: string) => `${label} : ${why}`,
    redone: "C’est fait. Vérifiez le résultat dans le code.",
    files: "Fichiers",
    changed: "Modifiés",
    all: "Tous",
    nothing: "Aucune modification",
    beside: "Afficher côte à côte",
    wrap: "Renvoyer les longues lignes",
    takeFile: "Accepter le fichier",
    follow: "Suivre l’agent",
    needsLeave: "L’agent attend votre accord pour lancer les tests",
    open: (count: number) =>
      count < 2 ? `${count} proposition` : `${count} propositions`,
    leaveAll: "Tout garder tel quel",
    toSummary: "Voir le bilan",
    terminal: "Tests",
    closeTerminal: "Fermer les résultats des tests",
    runs: (run: number, isFailed: boolean) =>
      `Essai ${run} ${isFailed ? "échoué" : "réussi"}`,
    done: (taken: number, left: number) =>
      left === 0
        ? `${taken} ${taken < 2 ? "modification acceptée" : "modifications acceptées"}.`
        : `${taken} ${taken < 2 ? "modification acceptée" : "modifications acceptées"}, ${left} ${left < 2 ? "laissée" : "laissées"} de côté.`,
    unchanged: "Le code n’a pas changé.",
    filesName: "Fichiers",
    linesName: "Lignes",
    testsName: "Tests",
    untested: "Non lancés",
    testsBefore: (all: number) => `${all} tests réussis avant votre relecture`,
    retest: {
      doing: "Nouveau lancement des tests sur le code retenu",
      done: (failed: number) =>
        failed === 0
          ? "Tests relancés sur le code retenu, tous réussis"
          : `Tests relancés sur le code retenu, ${failed} en échec`,
    },
    message: "Message de commit",
    commitText:
      "Arrondir une seule fois la remise membre\n\nArrondit vers le bas le total du séjour, et non plus chaque nuit.",
    commit: "Valider",
    mend: "Corriger",
    commitAnyway: "Valider quand même",
    wouldPass: (labels: readonly string[]) =>
      ` Avec ma proposition pour ${labels.map((label) => `« ${label} »`).join(" et ")}, les tests réussiraient.`,
    mending: {
      doing: (labels: readonly string[]) =>
        `Correction de ${labels.map((label) => `« ${label} »`).join(" et ")}`,
      done: (labels: readonly string[]) =>
        `Corrigé : ${labels.map((label) => `« ${label} »`).join(" et ")}`,
    },
    committed: "Commit créé",
    close: "Fermer",
  },
} satisfies FurtherTexts<typeof import("../../demos/coding-with-agent")>;
