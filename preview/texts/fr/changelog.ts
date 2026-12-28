import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    exampleLog: "Nouveautés avec filtres",
    exampleStates: "Chargement, vide, échec",
    title: "Nouveautés",
    subscribe: "S’abonner",
    subscribed: "Abonné",
    filter: "Filtrer par produit",
    api: "API",
    dashboard: "Tableau de bord",
    app: "Appli mobile",
    lastVisit: "Dernière visite le 1er décembre",
    actionNeeded: "Action requise avant le 31 mars",
    before: "Avant",
    after: "Après",
    beforeAfter: "Avant et après",
    showOlder: "Plus anciens",
    retryTitle: "Nouveaux essais de webhooks sur 24 heures",
    retry1:
      "Si votre serveur ne répond pas, nous réessayons désormais cinq fois en 24 heures.",
    retry2:
      "Les événements en échec restent 30 jours dans le tableau de bord pour être renvoyés.",
    filterTitle: "Recherche de factures par client",
    filter1:
      "La recherche porte maintenant sur le nom, l’adresse e-mail et le numéro client.",
    filter2:
      "Enregistrez une recherche pour la rouvrir depuis la barre latérale.",
    amountTitle: "Montants exprimés en nombres entiers",
    amount1:
      "L’API reçoit et renvoie les montants dans la plus petite unité de la devise afin d’éviter toute erreur d’arrondi.",
    amount2: "La version 3 continue de fonctionner jusqu’au 31 mars 2027.",
    approveTitle: "Validation des factures sur mobile",
    approve1:
      "Vous recevez une notification dès qu’une facture attend votre accord.",
    approve2:
      "Validez-la ou renvoyez-la directement depuis l’écran verrouillé.",
    darkTitle: "Mode sombre",
    dark1:
      "Le tableau de bord suit le réglage du système. Vous pouvez aussi forcer le thème clair ou sombre.",
    correctTitle: "Correction d’une facture après envoi",
    correct1:
      "La facture rectificative référence l’originale, et toutes deux restent dans vos archives.",
    scanTitle: "Numérisation des reçus papier",
    scan1:
      "L’application lit la date, le montant et la TVA, puis vous vérifiez avant d’enregistrer.",
    state: "État",
    stateLoading: "Chargement",
    stateEmpty: "Vide",
    stateFailed: "Échec",
    emptyTitle: "Aucune nouveauté pour l’appli mobile",
    showAll: "Tout afficher",
    failedTitle: "Impossible de charger les nouveautés",
    failedText: "Vos factures ne sont pas affectées.",
    tryAgain: "Réessayer",
  },
} satisfies FurtherTexts<typeof import("../../demos/changelog")>;
