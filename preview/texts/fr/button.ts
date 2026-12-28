import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    tones: "Teintes",
    tonesNote:
      "Réservez primary à l’action principale et prenez une teinte plus discrète pour le reste.",
    onColour: "Sur fond coloré",
    onColourNote:
      "La teinte surface donne un bouton clair lisible sur un fond coloré.",
    withIcon: "Avec icône",
    iconOnly: "Icône seule",
    iconOnlyNote:
      "La prop label définit le nom accessible et l’infobulle au survol.",
    iconTones: "Teintes de bouton icône",
    link: "Sous forme de lien",
    linkNote:
      "Passez une balise <a> à la prop render pour naviguer vers une autre page.",
    pressed: "État maintenu",
    disabled: "Désactivé",
    loading: "Chargement",
    loadingNote:
      "Le bouton conserve sa largeur pendant le chargement et la confirmation.",
    sizes: "Tailles",
    sizesNote:
      "Quatre hauteurs disponibles (36, 32, 28 et 24 px), chacune avec un rayon d’angle adapté.",
    iconSizes: "Tailles de bouton icône",
    saveIt: "Enregistrer",
    backToDraft: "Retour au brouillon",
    cancelIt: "Annuler",
    details: "Voir le détail",
    later: "Plus tard",
    sort: "Trier",
    remove: "Supprimer",
    revoke: "Révoquer",
    leave: "Quitter",
    overwrite: "Remplacer",
    review: "Vérifier",
    summary: "Résumer",
    start: "Lancer la réunion",
    addItem: "Ajouter",
    next: "Continuer",
    guide: "Lire le guide",
    settings: "Paramètres",
    pin: "Épingler",
    edit: "Modifier",
    scene: "Pied de boîte de dialogue",
    sceneNote:
      "Dans un pied de boîte de dialogue, les boutons se partagent la largeur à parts égales et un seul prend la teinte principale.",
    exportMinutes: "Exporter le compte rendu",
    close: "Fermer",
    sceneText:
      "Exporte les décisions et les actions à suivre, prêtes à partager avec les participants.",
    more: "Plus",
    polish: "Affiner le résumé",
    exportIt: "Exporter",
    advice: "Bonnes pratiques",
    adviceDo: "Réservez la teinte principale à l’unique action attendue.",
    adviceDont: "Ne placez pas deux boutons principaux côte à côte.",
    count: "Avec compteur",
    countNote:
      "Les lecteurs d’écran annoncent count après label, et il suffit de l’omettre lorsqu’il n’y a rien à compter.",
    basket: "Panier",
    news: "Notifications",
  },
} satisfies FurtherTexts<typeof import("../../demos/button")>;
