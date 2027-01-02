import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    inline: "Affichage intégré",
    dialog: "Dans une boîte de dialogue",
    dialogNote:
      'hotkey="k" permet de l’ouvrir avec ⌘K sur Mac et Ctrl+K sur les autres systèmes.',
    open: "Ouvrir la palette",
    pages: "Pages imbriquées",
    pagesNote:
      "Un élément avec page ouvre la CommandPage correspondante, tandis que Backspace dans le champ vide ou Escape revient en arrière.",
    recent: "Utilisées récemment",
    recentNote:
      "useRecentCommands enregistre vos derniers choix sous une clé du navigateur.",
    async: "Résultats du serveur",
    asyncNote:
      "Avec shouldFilter={false}, la liste affiche les résultats renvoyés par le serveur et loading affiche le squelette.",
    keywords: "Recherche par mots-clés",
    keywordsNote:
      "Les mots de keywords sont aussi pris en compte sans distinguer la casse, les accents, la largeur des caractères ni le type de kana, et les syllabes coréennes sont reconnues en cours de frappe.",
    goTo: "Aller à",
    calendar: "Calendrier",
    members: "Membres",
    invoices: "Factures",
    create: "Créer",
    note: "Nouvelle note",
    event: "Nouvel événement",
    invite: "Inviter un membre",
    settings: "Paramètres",
    theme: "Changer d’apparence",
    light: "Clair",
    dark: "Sombre",
    auto: "Système",
    assign: "Attribuer à",
    people: ["Camille Laurent", "Thomas Moreau", "Léa Lefèvre"],
    recentGroup: "Récentes",
    all: "Toutes les commandes",
    searchCustomers: "Rechercher un client",
    customers: [
      "Valfrais Alimentation",
      "Imprimerie Vercors",
      "Clinique Belvédère",
      "Voyages Aurore",
      "Librairie des Ormes",
      "Outillage Garrigue",
    ],
    cities: ["Lyon", "Nantes", "Bordeaux", "Lille", "Toulouse", "Rennes"],
    chosen: "Dernière exécution",
    ran: "La commande d’exemple a été exécutée",
    customer: "Client choisi",
    none: "Aucune pour l’instant",
    keywordsHint: "Essayez « règlement »",
    keywordsOf: {
      members: ["équipe", "personnes", "collaborateurs"],
      invoices: ["règlement", "comptabilité", "reçu"],
      theme: ["mode sombre", "couleur", "thème"],
      calendar: ["agenda", "planning", "date"],
    },
  },
} satisfies FurtherTexts<typeof import("../../demos/command")>;
