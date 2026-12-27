import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    titled: "Avec titre",
    ownIcon: "Icône personnalisée",
    noIcon: "Sans icône",
    narrow: "Conteneur étroit",
    again: "Réafficher",
    tones: "Teintes",
    tonesNote:
      "Chaque teinte affiche l’icône correspondante et s’annonce de façon adaptée aux lecteurs d’écran.",
    readOnly2: "Ce document est en lecture seule",
    prices: "Les nouveaux tarifs prennent effet demain",
    drafted: "Un brouillon est prêt pour relecture",
    allSaved: "Modifications enregistrées",
    notSaved:
      "Mis à jour dans une autre session, vos modifications n’ont pas été enregistrées",
    payment: "Impossible de vérifier votre paiement",
    withActions: "Avec actions",
    withActionsNote: "",
    offline: "Vous êtes hors ligne",
    offlineText:
      "Vos modifications seront enregistrées dès le retour de la connexion.",
    close: "Fermer",
    reconnect: "Reconnecter",
    scene: "Conflit de versions",
    minutes: "Compte rendu",
    latest: "Mettre à jour",
    keep: "Garder celle-ci",
    elsewhere: "Modifié dans un autre onglet",
    agreed:
      "Nous avons convenu d’un lancement le 10 mars et de deux présentations clients en février.",
  },
} satisfies FurtherTexts<typeof import("../../demos/notice")>;
