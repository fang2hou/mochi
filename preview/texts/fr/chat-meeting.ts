import type { FurtherTexts } from "../../src/define-texts";

export default {
  meetingTexts: {
    title: "Trouver un créneau",
    note: "Cinq agendas, deux fuseaux horaires et une heure commune. Vous voyez qui est disponible, jamais le détail de leur journée.",
    ask: "Pouvez-vous trouver une heure la semaine prochaine pour le point de lancement avec Camille, Sarah, Thomas et Julien ? Julien est à Montréal.",
    subject: "Point de lancement",
    people: {
      me: { name: "Vous", short: "Vous", place: "Paris" },
      a: { name: "Camille Laurent", short: "Camille", place: "Paris" },
      b: { name: "Sarah Benali", short: "Sarah", place: "Paris" },
      c: { name: "Thomas Moreau", short: "Thomas", place: "Paris" },
      far: { name: "Julien Pelletier", short: "Julien", place: "Montréal" },
    },
    offset: -360,
    farShort: "MTL",
    length: "Durée",
    proposals: "Créneaux proposés",
    best: "Tout le monde est libre, personne avant 9:00",
    straight: (name) =>
      `Tout le monde est libre, ${name} enchaîne après une réunion`,
    early: (name, time) =>
      `Tout le monde est libre, mais il est ${time} pour ${name}`,
    send: "Envoyer l’invitation à 4 personnes",
    sendNote: "Chacun la reçoit aussitôt par e-mail.",
    without: (names) => `Impossible pour ${names}.`,
    sent: "Invitation envoyée",
    taken: (name) => `Ce créneau vient d’être pris dans l’agenda de ${name}`,
    takenNote: (next) =>
      `Aucune invitation n’est partie. Le meilleur créneau suivant est ${next}.`,
    take: (time) => `Choisir ${time}`,
    update: "Envoyer le nouvel horaire à 4 personnes",
    updateNote:
      "L’invitation existante est mise à jour, sans envoyer de deuxième message.",
    updated: "Nouvel horaire envoyé",
    answers: "Réponses",
    declined: "Je devrai partir au bout d’une demi-heure",
    scripts: {
      "Pouvez-vous trouver une heure la semaine prochaine pour le point de lancement avec Camille, Sarah, Thomas et Julien ? Julien est à Montréal.":
        {
          steps: [
            {
              plan: "Recherche des créneaux libres sur 5 agendas",
              result: "5 agendas comparés",
              detail: "Disponibilités uniquement, aucun titre de rendez-vous.",
              ms: 2200,
            },
            {
              plan: "Prise en compte du décalage avec Montréal",
              result: "Horaires de travail à Montréal pris en compte",
              ms: 1300,
            },
          ],
          text: "Il n’y a que quelques créneaux où tout le monde est libre. Je prendrais le premier. Vous pouvez aussi cliquer ou tracer un autre horaire directement sur la semaine.",
          work: { kind: "meeting" },
        },
      sent: {
        text: "L’invitation est envoyée pour **{when}**. Les réponses s’afficheront ici.",
        work: {
          kind: "answers",
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      answered: {
        text: "Trois personnes ont accepté. Thomas ne peut rester que la première demi-heure. On garde quand même une heure ?",
        next: ["30 minutes suffisent"],
      },
      "30 minutes suffisent": {
        steps: [
          {
            plan: "Recherche de créneaux de 30 minutes",
            result: "Nouveaux créneaux libres trouvés",
            ms: 1400,
          },
        ],
        text: "Sur 30 minutes, Thomas peut rester jusqu’au bout à l’horaire déjà choisi. D’autres créneaux s’ouvrent aussi si vous préférez décaler.",
        work: {
          kind: "meeting",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
        },
      },
      updated: {
        text: "Le nouvel horaire est envoyé : **{when}**.",
        work: {
          kind: "answers",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      settled: {
        text: "Tous les quatre ont accepté. Le point est inscrit dans l’agenda de chacun.",
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/meeting-texts")>;
