import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    done: "Terminé",
    doneNote:
      "Cliquez sur un appel terminé pour afficher ses paramètres et son résultat.",
    running: "En cours",
    failed: "Échec",
    failedNote:
      "Un appel en échec se déplie de lui-même pour rendre l’erreur visible aussitôt.",
    simple: "Sans détail",
    scene: "Exécution complète",
    again: "Rejouer",
    looking: "Recherche des salles disponibles la semaine prochaine",
    looked: "Salles disponibles vérifiées pour la semaine prochaine",
    daysLabel: "Jours",
    days: "Du lun. 5 au ven. 9 janv.",
    peopleLabel: "Places",
    people: "8 ou plus",
    timeLabel: "Créneau",
    time: "13 h à 17 h",
    free: "La grande salle est libre mercredi de 13 h à 17 h. Les autres salles sont trop petites.",
    contacts: "Recherche d’un contact dans le fichier clients",
    companyLabel: "Société",
    company: "Atelier Rivage",
    departmentLabel: "Service",
    department: "Achats",
    found:
      "Votre interlocutrice aux achats est Hélène Marchand. Elle est joignable par téléphone après 10 h.",
    mail: "Échec de l’envoi de l’e-mail à Hélène Marchand",
    toLabel: "À",
    to: "Hélène Marchand, Atelier Rivage",
    subjectLabel: "Objet",
    subject: "Votre devis Atelier Rivage",
    refused:
      "La pièce jointe dépasse 25 Mo et a été refusée par le serveur de messagerie du destinataire.",
  },
} satisfies FurtherTexts<typeof import("../../demos/tool-call")>;
