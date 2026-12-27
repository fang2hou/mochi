import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    beside: "Côte à côte",
    besideNote:
      "Faites glisser la poignée pour régler la largeur, ou double-cliquez pour la réinitialiser.",
    trip: "Week-end à Saint-Malo",
    tripNote: "TGV de 9 h 00, hôtel près du port",
    tripText:
      "On prend le TGV de 9 h 00 samedi matin et on pose les sacs à l’hôtel. Galettes sur le port à midi, puis grande balade sur les remparts et la côte. Dimanche, grasse matinée et marché. S’il pleut, il y a l’aquarium ou le musée maritime.",
    gift: "Cadeau pour maman",
    giftNote: "Un parapluie pliant, ou la théière dont elle parle souvent",
    books: "Livres à rendre à la médiathèque",
    booksNote: "Les trois avant vendredi",
    rail: "Repli en barre d’icônes",
    railNote:
      "Glisser nettement sous la largeur minimale replie le volet en icônes avec infobulles.",
    railFold: "Replier le panneau",
    railOpen: "Déplier le panneau",
    railPlaces: "Menu",
    railHome: "Phare",
    settings: "Paramètres",
    inbox: "Réception",
    inboxNote:
      "12 non lus. Le dernier vient d’Élise à propos de la date de livraison.",
    calendar: "Calendrier",
    calendarNote:
      "Réunion à 11 h 00 aujourd’hui, revue des prototypes à 15 h 00.",
    voices: "Retours clients",
    voicesNote: "Trois nouveaux avis, tous positifs sur la nouvelle poignée.",
    files: "Fichiers",
    filesNote: "Thomas a relu la maquette du catalogue de printemps hier soir.",
    railTeam: "Équipe",
    members: "Membres",
    membersNote: "Sept actifs. Inès est en congé aujourd’hui.",
    reports: "Rapports",
    reportsNote: "Novembre est bouclé. Décembre est attendu vendredi prochain.",
    three: "Trois volets",
    threeNote:
      "Déplacer une poignée ne redimensionne que les deux volets adjacents.",
    above: "Empilement vertical",
    collapsing: "Volet repliable",
    collapsingNote:
      "Passez collapsible pour replier le volet au-delà de minSize ou via un bouton.",
    remembered: "Tailles mémorisées",
    rememberedNote:
      "Passez storageKey pour conserver la taille des volets d’une visite à l’autre.",
    mail: "Vue liste et détail",
    advice: "Bonnes pratiques",
    places: "Calques",
    details: "Détails",
    page: "Canevas",
    drawing: "Canevas",
    log: "Console",
    toggle: "Liste",
    subject: "À prévoir pour jeudi",
    greeting: "Bonjour Camille,",
    p1: "Voici le programme de la visite de site la semaine prochaine.",
    p2: "On se retrouve à 10 h 00 à l’accueil. Prévois des chaussures confortables, la visite est maintenue même sous la pluie.",
    p3: "Le déjeuner est prévu sur place. Dis-moi d’ici mardi si tu as des contraintes alimentaires.",
    closing: "Nicolas Mercier",
    from1: "Nicolas Mercier",
    from2: "Inès Moreau",
    from3: "Thomas Petit",
    from4: "Élise Garnier",
    subject2: "Nouvelle adresse de facturation",
    subject3: "Compte rendu de lundi",
    subject4: "Planning du mois prochain",
    doText:
      "Utilisez des volets redimensionnables quand ajuster la largeur aide à lire ou travailler, comme dans une vue liste et détail.",
    doRail:
      "Repliez en barre d’icônes uniquement si chaque destination possède une icône reconnaissable.",
    dontRail:
      "N’utilisez pas de barre d’icônes pour une liste homogène d’e-mails ou de fichiers, repliez plutôt le volet complètement.",
    dontText:
      "Fixez toujours une largeur minimale pour que le contenu reste lisible.",
  },
} satisfies FurtherTexts<typeof import("../../demos/resizable")>;
