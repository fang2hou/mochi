import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    live: "Réponse en continu",
    liveNote:
      "Chaque nouveau prompt se fixe en haut pendant que la réponse s’affiche, et le défilement automatique s’arrête dès que vous remontez.",
    thinking: "Réflexion",
    question: "Que faut-il pour référencer un nouveau fournisseur ?",
    answer:
      "Il vous faut sa raison sociale, son adresse, un RIB et le nom d’un interlocuteur. Vérifiez les coordonnées bancaires à partir d’un RIB officiel ou d’une facture.",
    draft: "Comment se passe le référencement étape par étape ?",
    reply: [
      "Le référencement d’un fournisseur passe par un contrôle comptable puis par la validation de votre direction. Comptez au moins trois jours ouvrés.",
      "Remplissez d’abord le formulaire de demande, joignez un RIB et envoyez le tout à la comptabilité. Indiquez la raison sociale exacte : les noms abrégés sont généralement refusés.",
      "La comptabilité vérifie le titulaire du compte et s’assure que le fournisseur n’existe pas déjà dans notre base. Cela prend un à deux jours, et un jour de plus sur les trois derniers jours du mois lors de l’envoi des factures.",
      "Dès validation par votre responsable, vous recevez une notification et pouvez sélectionner le fournisseur dans vos bons de commande et factures.",
      "En cas d’urgence, précisez la date souhaitée et le motif. Et si la première commande dépasse 10 000 €, joignez directement le contrat pour regrouper les deux contrôles.",
    ],
    long: "Chargement des messages précédents",
    longNote:
      "Les messages plus anciens s’ajoutent en haut sans faire sauter votre position de lecture.",
    first: "Première question chargée",
    lastWeek: "Jeudi dernier",
    ask: "Combien de commandes avons-nous reçues hier ?",
    report: (orders, more) =>
      more >= 0
        ? `${orders} commandes reçues hier, soit ${more} de plus que le jour ouvré précédent.`
        : `${orders} commandes reçues hier, soit ${-more} de moins que le jour ouvré précédent.`,
    remarks: [
      "Les expéditions partent dans les temps.",
      "Un article arrive en stock bas ; l’entrepôt vérifie la date du prochain réapprovisionnement.",
      "Deux clients souhaitent modifier leurs quantités. En les rappelant ce matin, l’envoi du jour peut encore être ajusté.",
      "Aucune commande urgente n’a été passée.",
    ],
    questions: "Aller à une question",
    questionsNote:
      "Le bouton en haut à droite liste toutes les questions ; en choisir une fait défiler la conversation jusqu’à elle.",
    room: "Salle de réunion",
    yesterday: "Hier",
    today: "Aujourd’hui",
    seats:
      "Combien de personnes tiennent dans la pièce vide du troisième étage ?",
    buying:
      "Nous aimerions y mettre un écran, une caméra et un tableau blanc. Si le budget du mois n’en couvre que deux, lesquels acheter en premier et lequel peut attendre le printemps ?",
    approval: "Qui doit valider la commande ?",
    ready: "Quand pourrons-nous utiliser la salle ?",
    seatsReply:
      "Huit autour d’une table, ou douze sans l’armoire. La pièce mesure 4,2 m sur 5,6 m et la porte s’ouvre vers l’extérieur.",
    buyingReply:
      "Commencez par l’écran et la caméra : la moitié de vos réunions ont au moins un participant à distance. En attendant, le tableau à roulettes de la réserve fera l’affaire.",
    approvalReply:
      "Votre responsable de service, car le montant dépasse 1 000 €. Joignez le devis à la demande pour n’avoir qu’une seule validation.",
    readyReply:
      "Vers le 20 janvier. Comptez dix jours de livraison et une demi-journée d’installation.",
  },
} satisfies FurtherTexts<typeof import("../../demos/chat-thread")>;
