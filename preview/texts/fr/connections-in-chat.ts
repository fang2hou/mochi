import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    exampleWorking: "Associer en cours de tâche",
    exampleChoice: "Pour cette conversation",
    chatTitle: "Réunion avec Thomas",
    again: "Recommencer",
    write: "Écrire un message",
    question:
      "Trouvez une heure avec Thomas cette semaine et réservez une salle.",
    needs:
      "Pour voir vos disponibilités communes, j’ai besoin d’accéder à votre agenda.",
    reads: "Peut voir",
    readsValue: "Événements, invités et salles",
    changes: "Peut modifier",
    changesValue: "Créer des événements après votre accord",
    duration: "Durée",
    durationValue: "Jusqu’à dissociation",
    connect: "Associer",
    notNow: "Pas maintenant",
    agreed: "Accepté",
    declined: "Non associé",
    without:
      "Entendu. Indiquez-moi deux ou trois créneaux qui vous conviennent et j’écrirai à Thomas.",
    waiting: "En attente de votre connexion",
    cancel: "Annuler",
    cancelled: "Connexion annulée",
    tryAgain: "Réessayer",
    connectedAs: (account: string) => `Agenda associé au compte ${account}`,
    stepDays: "Comparer les deux agendas",
    stepRoom: "Chercher une salle libre",
    answer:
      "Jeudi de 14 h à 15 h vous convient à tous les deux, et la salle Chêne est libre. Voulez-vous que j’envoie l’invitation ?",
    choose: "Services et skills",
    chooseCount: (count: string) => `Services et skills, ${count} activés`,
    services: "Services",
    skills: "Skills",
    calendar: "Agenda",
    mail: "Messagerie",
    drive: "Stockage cloud",
    report: "Rapport hebdomadaire",
    minutes: "Compte rendu",
    connectMore: "Associer un service",
  },
} satisfies FurtherTexts<typeof import("../../demos/connections-in-chat")>;
