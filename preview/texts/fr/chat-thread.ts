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
  },
} satisfies FurtherTexts<typeof import("../../demos/chat-thread")>;
