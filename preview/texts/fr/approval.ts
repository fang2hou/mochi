import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    allowed: "Autorisé",
    allowedAlways: "Toujours autorisé",
    refused: "Refusé",
    scene: "Demande d’approbation",
    sceneNote:
      "L’utilisateur autorise ou refuse en un clic, ou saisit d’abord une consigne différente.",
    instead: "ex. seulement pour ce mois-ci",
    again: "Redemander",
    mail: "Je souhaite envoyer un rappel par e-mail à trois clients pour une facture échue.",
    mailFacts: [
      ["À", "Service comptabilité des trois clients"],
      ["Objet", "Votre facture de novembre"],
      ["Envoi", "Aujourd’hui à 15 h"],
    ],
    always: "Option « Toujours autoriser »",
    alwaysNote:
      "Proposez cette option sur les actions récurrentes qu’on ne veut pas revalider à chaque fois.",
    command:
      "Je dois exécuter cette commande pour mettre à jour le bilan des ventes.",
    consent: "Oui ou non uniquement",
    consentNote:
      "Passez hideReply pour masquer le champ texte quand seule une réponse binaire a du sens, comme l’accord d’enregistrement.",
    record:
      "Je souhaite enregistrer la réunion afin de préparer le compte rendu.",
    calendar:
      "Je souhaite déplacer la réunion d’équipe de la semaine prochaine du mardi 10 h au jeudi 14 h.",
    calendarFacts: [
      ["Participants", "Camille Moreau, Thomas Bernard et quatre autres"],
    ],
    share:
      "Je souhaite partager le dossier des devis avec des personnes extérieures à l’entreprise.",
    shareFacts: [["Accès", "Toute personne disposant du lien"]],
    folder:
      "Je souhaite enregistrer le compte rendu dans le dossier « Préparation 2026 ».",
    said: "Envoie plutôt à chaque client son propre devis en PDF.",
    by: "Camille Moreau",
  },
} satisfies FurtherTexts<typeof import("../../demos/approval")>;
