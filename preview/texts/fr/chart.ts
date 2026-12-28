import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    strip: "État quotidien",
    stripNote:
      "Lorsque l’espace ne suffit pas pour afficher tous les jours, seuls les plus récents apparaissent.",
    signIn: "Connexion",
    sync: "Synchronisation de fichiers",
    up: "Opérationnel",
    slow: "Dégradé",
    down: "Panne",
    slowFor: "Ralenti pendant 3 h 10 min",
    downFor: "En panne pendant 42 min",
    bars: "Histogramme",
    barsNote:
      "xKey indique la clé de l’axe horizontal et config définit les séries ; les objets Date suivent la langue de la page.",
    grouped: "Barres groupées",
    groupedNote:
      "Chaque série associe un motif distinct à sa couleur, et les touches fléchées permettent de passer d’un point à l’autre.",
    stacked: "Barres empilées",
    lines: "Courbes",
    linesNote:
      "Chaque courbe possède son propre repère et valueFormat accepte les options de Intl.NumberFormat.",
    area: "Graphique en aires",
    areaNote:
      'Avec style: "currency", l’échelle abrège automatiquement les grands montants.',
    shares: "Répartition",
    sharesNote:
      "Chaque part s’affiche à côté de l’anneau avec son montant et son pourcentage.",
    newValues: "Mise à jour des valeurs",
    newValuesNote:
      "Lorsque les données changent, chaque point glisse depuis sa position au lieu de redessiner tout le graphique.",
    inTiles: "Dans une carte d’indicateur",
    inRows: "Dans les lignes d’un tableau",
    belowZero: "Valeurs négatives",
    onTheWay: "Chargement",
    noData: "Sans données",
    oneValue: "Valeur unique",
    ordersByMonth: "Commandes par mois",
    ordersByChannel: "Commandes par canal de vente",
    salesByMonth: "Chiffre d’affaires mensuel",
    replyTime: "Délai moyen de réponse",
    orders: "Commandes",
    sales: "Chiffre d’affaires",
    web: "Boutique en ligne",
    shop: "Magasins",
    phone: "Téléphone",
    partner: "Revendeurs",
    chat: "Messagerie",
    mail: "E-mail",
    visitors: "Visiteurs",
    returns: "Retours",
    channel: "Canal",
    lastWeeks: "6 dernières semaines",
    balance: "Évolution des membres",
    showThisYear: "Afficher cette année",
    showLastYear: "Afficher l’an dernier",
    toggleLoading: "Basculer le chargement",
    currency: "EUR",
    scale: 1,
  },
} satisfies FurtherTexts<typeof import("../../demos/chart")>;
