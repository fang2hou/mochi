import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    example: "Rendre un avis plus court et plus chaleureux",
    exampleReviewing: "Examiner les modifications une à une",
    file: "Avis sur les horaires",
    gap: " ",
    byWords: true,
    count: (count: number) => `${count} mots`,
    words: {
      title: "Avis relatif à la modification des horaires d’assistance",
      greeting:
        "Nous tenons à vous exprimer notre profonde gratitude pour la confiance que vous nous témoignez.",
      why: "Face à la hausse des demandes, nous avons réorganisé ",
      nameFirst: "le Centre d’assistance à la clientèle",
      whyEnd: ".",
      hoursHeading: "Ce qui change",
      fromBefore: "",
      from: "À compter du",
      fromAfter:
        " mercredi 3 février, nos lignes restent ouvertes une heure de plus, et le samedi aussi.",
      saturday: "Aucune permanence",
      asksHeading: "Avant de nous appeler",
      busy: "Il est à prévoir que les délais d’attente soient plus longs durant les trois premiers jours.",
      urgent: "En cas d’urgence, contactez ",
      nameSecond: "le Centre d’assistance à la clientèle",
      urgentEnd: " par chat.",
      contract:
        "Toute demande de modification de contrat devra nous parvenir au plus tard le vendredi 29 janvier.",
      detour:
        "Par ailleurs, faute de place, les circonstances ayant conduit à cette réorganisation ne sont pas exposées dans le présent avis.",
      sorry:
        "Vous avez été nombreux à patienter au téléphone en décembre, et toute l’équipe en est sincèrement désolée.",
      reply: "",
      closing:
        "Nous vous prions d’agréer l’expression de nos salutations distinguées.",
    },
    table: "Horaires",
    day: "Jour",
    until: "Jusqu’au 2 février",
    since: "Dès le 3 février",
    weekdays: "Lun.–ven.",
    weekdaysUntil: "9 h–18 h",
    weekdaysSince: "9 h–19 h",
    saturdays: "Samedi",
    saturdaysSince: "10 h–17 h",
    sundays: "Dimanche",
    closed: "Fermé",
    changes: {
      title: {
        label: "Titre",
        after: "Nos horaires s’élargissent",
        reason: "L’objet suffit à dire ce qui change.",
        again: "Appelez-nous aussi le samedi",
      },
      greeting: {
        label: "Phrase d’ouverture",
        after: "Merci de votre confiance.",
        reason: "La même idée, avec des mots de tous les jours.",
        again: "Merci d’être à nos côtés.",
      },
      name: {
        label: "Nom du service (2 endroits)",
        after: "le service client",
        reason: "C’est le nom employé sur les pages d’aide.",
      },
      from: {
        label: "« À compter du » devient « Dès le »",
        after: "Dès le",
        reason: "Plus proche de la langue parlée.",
      },
      saturday: {
        label: "Tableau : samedi",
        after: "Fermé",
        reason: "Comme à la ligne du dimanche, juste en dessous.",
      },
      detour: {
        label: "Paragraphe sur le contexte",
        after: "",
        reason:
          "Il dit seulement qu’il ne dira rien : il ne manquera à personne.",
      },
      sorry: {
        label: "Excuses pour décembre",
        after: "Pardon pour les longues attentes de décembre.",
        reason: "Si vous voulez raccourcir, les excuses restent entières.",
        again: "Nous sommes désolés pour l’attente en décembre.",
      },
      reply: {
        label: "Où poser ses questions",
        after:
          "Une question ? Répondez simplement à cet e-mail, nous vous répondrons sous un jour ouvré.",
        reason: "On sait à qui s’adresser une fois la lecture finie.",
        again: "Une question ? Répondez simplement à cet e-mail.",
      },
    },
    shorter: {
      busy: "L’attente pourra être plus longue les trois premiers jours.",
      contract:
        "Pour modifier votre contrat, écrivez-nous avant le vendredi 29 janvier au soir.",
      closing: "Au plaisir de vous entendre.",
    },
    wish: "Plus court et plus chaleureux, s’il te plaît",
    steps: [
      "Avis lu en entier",
      "Ton comparé à deux avis précédents",
      "8 modifications préparées",
    ],
    running: "Lecture de l’avis",
    ran: "Avis lu, modifications prêtes",
    answer:
      "Je propose 8 modifications : des mots plus simples partout, et un paragraphe en moins qui ne manquera à personne.",
    chat: "Agent",
    askAgent: "Demander à l’agent",
    close: "Fermer",
    placeholder: "Que faut-il changer ?",
    onlyHere:
      "Sélectionnez un passage du texte et je ne réécrirai que celui-là.",
    short: "Plus court",
    soft: "Plus chaleureux",
    how: "Que faut-il changer ?",
    passage: "Passage sélectionné",
    asked: (passage: string, how: string) => `« ${passage} » : ${how}`,
    rewritten: "C’est fait, à vous de voir dans le texte.",
    rewrittenReason: "Seul le passage sélectionné a changé.",
    asItIs:
      "C’est déjà court : couper davantage changerait le sens, j’ai donc laissé tel quel.",
    open: (count: number) =>
      count === 1 ? "1 suggestion" : `${count} suggestions`,
    apart: (count: number) =>
      count === 1
        ? "La phrase que vous avez écrite n’a pas bougé."
        : `Les ${count} phrases que vous avez écrites n’ont pas bougé.`,
    leaveAll: "Tout garder tel quel",
    done: (taken: number, left: number) =>
      left === 0
        ? `Modifications acceptées : ${taken}.`
        : `Modifications acceptées : ${taken}. Passages inchangés : ${left}.`,
    unchanged: "Le texte est resté tel quel.",
    back: "Revenir à la version d’avant",
    wentBack: "L’avis est revenu à sa version d’avant.",
    versions: "Versions",
    original: "Avant les modifications",
    revised: "Plus court, plus chaleureux",
    returned: "Retour à la version d’avant",
    looking: "Vous consultez une version antérieure",
    toLatest: "Version actuelle",
    bringBack: "Restaurer cette version",
  },
} satisfies FurtherTexts<typeof import("../../demos/writing-with-agent")>;
