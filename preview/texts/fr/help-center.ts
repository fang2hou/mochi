import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    exampleHome: "De la question à la réponse",
    exampleStates: "Chargement, aucun résultat, erreur",
    ask: "Comment pouvons-nous vous aider ?",
    search: "Rechercher dans l’aide",
    often: "Articles fréquents",
    found: "Articles",
    home: "Aide",
    signIn: "Connexion",
    invoices: "Factures",
    payments: "Paiements",
    team: "Équipe",
    plan: "Abonnement",
    data: "Import et export",
    code: "Je ne reçois pas mon code de connexion",
    codeLead:
      "Le code arrive en moins d’une minute. Si vous ne le voyez pas, l’une de ces vérifications suffit généralement.",
    codeSteps: [
      "Vérifiez votre dossier de courriers indésirables.",
      "Demandez un nouveau code. Seul le dernier envoyé fonctionne.",
      "Demandez à votre service informatique si nos e-mails sont bloqués.",
    ],
    phone: "J’ai perdu le téléphone qui me sert à me connecter",
    phoneLead:
      "Un code de secours vous permet de retrouver l’accès à votre compte.",
    phoneSteps: [
      "Sur la page de connexion, choisissez « Utiliser un code de secours ».",
      "Saisissez l’un des codes enregistrés lors de l’activation de la double authentification.",
      "Ajoutez votre nouveau téléphone dans Sécurité.",
    ],
    address: "Modifier l’adresse sur une facture envoyée",
    addressLead:
      "Une facture envoyée ne peut plus être modifiée : vous la remplacez par une facture rectificative.",
    addressSteps: [
      "Ouvrez la facture et choisissez « Rectifier ».",
      "Saisissez la nouvelle adresse et vérifiez le reste.",
      "Envoyez-la. Votre client reçoit l’avoir d’annulation et la facture rectificative dans le même e-mail.",
    ],
    remind: "Relancer un client pour un paiement",
    remindLead:
      "Vous pouvez envoyer une relance dès le lendemain de l’échéance.",
    remindSteps: [
      "Ouvrez Factures et filtrez par « En retard ».",
      "Sélectionnez les factures à relancer.",
      "Choisissez « Envoyer une relance » et vérifiez le message.",
    ],
    declined: "La carte d’un client a été refusée",
    declinedLead:
      "Seule la banque de votre client connaît le motif exact du refus.",
    declinedSteps: [
      "Invitez votre client à essayer une autre carte ou à payer par virement.",
      "Ouvrez la facture et choisissez « Renvoyer le lien de paiement ».",
    ],
    refund: "Rembourser un paiement",
    refundLead:
      "Le remboursement est crédité sur la carte utilisée sous cinq jours ouvrés maximum.",
    refundSteps: [
      "Ouvrez le paiement et choisissez « Rembourser ».",
      "Saisissez le montant total ou un montant partiel.",
      "Confirmez. Votre client est prévenu par e-mail.",
    ],
    invite: "Ajouter quelqu’un à mon équipe",
    inviteLead:
      "Chacun se connecte avec sa propre adresse e-mail, sans jamais partager de mot de passe.",
    inviteSteps: [
      "Ouvrez Équipe et choisissez « Inviter ».",
      "Saisissez l’adresse e-mail et choisissez un rôle.",
      "L’invitation est valable sept jours.",
    ],
    leave: "Départ d’un membre de l’équipe",
    leaveLead:
      "Retirez son accès tout en conservant l’ensemble de son travail.",
    leaveSteps: [
      "Ouvrez Équipe et sélectionnez la personne.",
      "Choisissez qui reprend le suivi de ses clients.",
      "Choisissez « Retirer ». Son accès prend fin immédiatement.",
    ],
    receipt: "Télécharger les reçus de mon abonnement",
    receiptLead:
      "Tous vos reçus depuis votre inscription sont disponibles au téléchargement.",
    receiptSteps: [
      "Ouvrez Paramètres, puis Abonnement.",
      "Choisissez « Reçus » et sélectionnez un mois.",
    ],
    cancel: "Résilier mon abonnement",
    cancelLead:
      "Vous pouvez résilier à tout moment. Votre abonnement reste actif jusqu’à la fin du mois payé.",
    cancelSteps: [
      "Ouvrez Paramètres, puis Abonnement.",
      "Choisissez « Résilier l’abonnement » et confirmez.",
      "Téléchargez vos factures. Nous les conservons pendant 90 jours.",
    ],
    export: "Exporter les factures pour mon expert-comptable",
    exportLead:
      "Vous obtenez un seul fichier regroupant toutes les factures et tous les paiements.",
    exportSteps: [
      "Ouvrez Factures et choisissez « Exporter ».",
      "Choisissez la période et le format demandé par votre expert-comptable.",
      "Envoyez le fichier ou partagez le lien.",
    ],
    import: "Importer des clients depuis un tableur",
    importLead: "Un fichier CSV avec un client par ligne suffit.",
    importSteps: [
      "Ouvrez Clients et choisissez « Importer ».",
      "Associez les colonnes à nos champs.",
      "Vérifiez l’aperçu, puis lancez l’import.",
    ],
    helped: "Cet article vous a-t-il aidé ?",
    thanks: "Ravis d’avoir pu vous aider.",
    sorry: "Écrivez-nous ci-dessous, nous allons régler cela ensemble.",
    person: "Toujours besoin d’aide ?",
    personOpen:
      "Nous répondons généralement en moins de 10 minutes, jusqu’à 18 h 00.",
    personClosed:
      "Nous revenons demain à 9 h 00 et répondons à chaque message.",
    write: "Nous écrire",
    number: "01 99 00 01 42",
    sam: "Camille Moreau",
    ida: "Inès Laurent",
    leo: "Lucas Bernard",
    about: "De quoi s’agit-il ?",
    choose: "Choisir un sujet",
    what: "Que s’est-il passé ?",
    whatHint: "Qu’attendiez-vous et que s’est-il affiché ?",
    replyTo: "Où vous répondre ?",
    mail: "claire@example.com",
    mailWrong: "Saisissez une adresse e-mail de la forme nom@example.com.",
    send: "Envoyer",
    cancelForm: "Annuler",
    sentTitle: "Nous avons bien reçu votre message",
    sentText: (mail: string) =>
      `Camille répondra à ${mail} d’ici 14 h 40 environ.`,
    done: "Terminé",
    state: "État",
    stateLoading: "Chargement",
    stateNone: "Aucun résultat",
    stateFailed: "Erreur",
    none: (word: string) => `Aucun article pour « ${word} »`,
    noneText: "Essayez un autre terme ou écrivez-nous.",
    noneWord: "fax",
    showAll: "Afficher tous les sujets",
    failed: "La recherche est indisponible",
    failedText: "Vérifiez votre connexion et réessayez.",
    tryAgain: "Réessayer",
  },
} satisfies FurtherTexts<typeof import("../../demos/help-center")>;
