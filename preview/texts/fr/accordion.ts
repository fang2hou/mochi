import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    surfaces: "Exemple de base",
    disabled: "Désactivé",
    scene: "Liste de paramètres",
    surfacesNote:
      "Plusieurs sections peuvent rester dépliées en même temps par défaut.",
    linesNote:
      "Utilisez des séparateurs dans une carte. Passez multiple={false} pour n’autoriser qu’une section dépliée à la fois.",
    lines: "Séparateurs",
    q1: "Que peuvent faire les personnes invitées ?",
    a1: "Elles peuvent lire les documents partagés et les commenter. Pour leur permettre de modifier un contenu, changez leur rôle dans la liste des membres.",
    q2: "Puis-je changer de moyen de paiement ?",
    a2: "À tout moment. Le nouveau moyen s’appliquera dès la facture suivante.",
    q3: "Que deviennent mes données si je pars ?",
    a3: "Vous avez 30 jours pour les restaurer. Passé ce délai, tout est supprimé.",
    reissue: "Rééditer une facture",
    soon: "Bientôt disponible.",
    workspace: "Paramètres de l’espace",
    twelve: "12 membres",
    members: "Membres",
    membersText: "Deux administrateurs, six éditeurs et quatre lecteurs.",
    payment: "Paiement",
    paymentText:
      "Prochain prélèvement le 4 janvier. Le reçu est envoyé le lendemain.",
    check: "À vérifier",
    security: "Sécurité",
    securityText: "Trois membres n’ont pas activé la double authentification.",
  },
} satisfies FurtherTexts<typeof import("../../demos/accordion")>;
