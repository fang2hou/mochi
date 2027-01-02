import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    withActions: "Actions sous la réponse",
    writing: "Génération en cours",
    withFile: "Avec pièce jointe",
    withSources: "Étapes et citations",
    turns: "Échange complet",
    turnsNote: "",
    file: "Compte rendu réunion 22 déc.docx",
    ask: "Relis ce compte rendu et sors-moi ce qui doit être fait d’ici la semaine prochaine.",
    answer:
      "Cinq sujets ont été abordés en réunion, dont deux à boucler d’ici la semaine prochaine :",
    point1: "Renvoyer le devis corrigé.",
    rest1:
      " Pour Camille. Isoler la maintenance sur une ligne à part et l’envoyer au client avant le 29 décembre.",
    point2: "Poser une option sur la salle.",
    rest2:
      " Pour Thomas. Bloquer une salle de 80 places pour les deux journées.",
    close:
      "Appelez le lieu en premier, l’accueil ferme plus tôt pour les fêtes. Les trois autres points attendront la réunion de janvier.",
    step1: "Lecture du compte rendu complet",
    step2: "Vérification des responsables dans l’agenda",
    step3: "Consultation des horaires de fin d’année du lieu",
    minutesTitle: "Réunion de préparation du 22 décembre",
    minutesPlace: "Fichier joint",
    minutesExcerpt:
      "Camille renvoie le devis d’ici le 29 décembre en séparant la ligne maintenance.",
    venueTitle: "Guide de réservation des salles",
    venuePlace: "Espace partagé d’équipe",
    venueExcerpt:
      "Appeler pour poser une option. Dernier jour ouvré avant fermeture annuelle : le 28 décembre.",
    scene: "Fil en cours d’écriture",
    sceneNote:
      "Passez la prop streaming pendant la génération pour réserver la hauteur des actions et éviter tout décalage de mise en page à la fin.",
    question:
      "Quel est le délai pour envoyer les notes de frais de déplacement ?",
    reply:
      "Déposez-les dans les dix jours suivant votre retour. Une photo des justificatifs suffit si la date et le montant sont lisibles. En fin de mois, envoyez le dossier avant la clôture comptable pour être remboursé sur la paie suivante.",
    nextQuestion: "Et si j’ai perdu un ticket ?",
    nextReply:
      "Demandez d’abord un duplicata au commerçant. S’il ne peut pas en fournir, rédigez une attestation sur l’honneur avec la date, le montant, le nom de l’enseigne et le motif, faites-la signer par votre responsable et transmettez-la à la comptabilité. Joignez le relevé bancaire en cas de paiement par carte pour accélérer la validation.",
    citing: "Sources dans une réponse",
    citingNote:
      "Chaque [1] du texte devient une citation dès que le numéro est complet. « Réessayer » relance l’affichage progressif.",
    cited:
      "Le devis révisé est attendu pour le 29 décembre, avec la maintenance sur une ligne à part.[1] La salle ne prend les options que par téléphone.[2]\n\nElle ferme après le 28 décembre : appelez-la d’abord et tout sera réglé avant les fêtes.[1][2]",
  },
} satisfies FurtherTexts<typeof import("../../demos/message")>;
