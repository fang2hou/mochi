import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    promise: "Promesse",
    summarise: "Résumer",
    stack: "Sans provider",
    stackNote:
      "ToastStack fonctionne seul ou rejoint la pile d’un provider parent.",
    imperativeNote:
      "Le décompte s’arrête au survol, et un glissement vers la droite ou le bas ferme le toast.",
    declarative: "Contrôlé",
    declarativeNote:
      "Un toast contrôlé reste affiché tant qu’il est rendu, ce qui convient aux erreurs persistantes.",
    copied: "Lien copié",
    oneLine: "Une ligne",
    sharedTitle: "Compte rendu partagé",
    sharedText:
      "Six participants ont reçu un e-mail. Gérez les accès dans les réglages de la réunion.",
    withTitle: "Avec titre",
    several: "Plusieurs toasts",
    added: (count) => `${count} actions à suivre ajoutées`,
    success: "Succès",
    failure: "Erreur",
    saved: "Modifications enregistrées",
    notSaved: "Enregistrement impossible",
    offline: "Vous êtes hors ligne. Vérifiez votre connexion.",
    action: "Avec action",
    removed: "« Plan de recrutement T2 » supprimé",
    undo: "Annuler",
    restored: "Rétabli",
    withUndo: "Supprimer et annuler",
    writing: "Rédaction de la synthèse…",
    written: "Synthèse prête",
    notWritten: "Impossible de rédiger la synthèse",
    clear: "Masquer l’erreur",
    raise: "Déclencher l’erreur",
    retry: "Réessayer",
    listFailed: "Impossible de mettre à jour la liste",
    recordingError: "Erreur micro",
    micFailed:
      "Impossible de lancer l’enregistrement. Vérifiez l’accès au micro.",
  },
} satisfies FurtherTexts<typeof import("../../demos/toast")>;
