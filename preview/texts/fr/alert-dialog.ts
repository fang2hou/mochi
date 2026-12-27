import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    danger: "Action destructive",
    warning: "Avertissement",
    locked: "Verrouillé pendant l’action",
    lockedNote:
      "Les boutons restent désactivés et le dialogue demeure ouvert jusqu’à la fin du traitement.",
    confirm: "Confirmation simple",
    confirmNote:
      "Le focus se place d’abord sur Annuler et le clic extérieur est ignoré pour éviter toute erreur.",
    end: "Terminer la réunion",
    endTitle: "Terminer la réunion ?",
    endText: "L’enregistrement s’arrête et le compte rendu est généré.",
    endIt: "Terminer",
    remove: "Supprimer la réunion",
    removeTitle: "Supprimer cette réunion ?",
    removeText:
      "L’enregistrement et le compte rendu seront supprimés définitivement.",
    removeIt: "Supprimer",
    overwrite: "Remplacer",
    overwriteTitle: "Remplacer les modifications d’un collègue ?",
    overwriteText:
      "Un membre de l’équipe a modifié cette note il y a trois minutes.",
    overwriteIt: "Remplacer",
    parts: "Composition",
    partsNote:
      "Assemblez directement les sous-composants AlertDialog quand ConfirmDialog ne suffit pas.",
    discard: "Abandonner le brouillon",
    discardTitle: "Abandonner le brouillon ?",
    discardText: "La note commencée n’a pas été enregistrée.",
    backToEdit: "Continuer la saisie",
    discardIt: "Abandonner",
  },
} satisfies FurtherTexts<typeof import("../../demos/alert-dialog")>;
