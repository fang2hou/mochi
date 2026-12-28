import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    titled: "Avec titre",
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
    strengths: "Intensités",
    strengthsNote:
      "Utilisez quiet par défaut, et réservez strong au seul encart incontournable de la page, comme une erreur qui bloque le travail.",
    strongTones: "Teintes en mode strong",
    closable: "Avec bouton de fermeture",
    flush: "Bord à bord",
    flushNote:
      "S’utilise pour un encart qui concerne toute la page ; il s’étend d’un bord à l’autre.",
    banner: "Bannière d’erreur",
    usage: "Impossible de charger la consommation",
    exported: "Échec d’export",
    exportedNote:
      "Indiquez clairement ce qui a échoué et proposez tout de suite de quoi relancer.",
    retry: "Réessayer",
    failed: "Impossible d’exporter le compte rendu",
    failedNote: "Vérifiez votre connexion puis réessayez.",
  },
} satisfies FurtherTexts<typeof import("../../demos/notice")>;
