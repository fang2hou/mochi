import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    app: "Ancre libre",
    appNote:
      "Ouvrez le popover par le code sur n’importe quel élément ; Échap le ferme et rend le focus.",
    draft: "Avec un formulaire",
    draftNote:
      "Un clic à l’extérieur ne ferme pas le popover, ce qui évite de perdre une saisie en cours.",
    menu: "Ouverture depuis un menu",
    menuNote:
      "Ouvert depuis une entrée de menu, le focus passe dans le popover au lieu de revenir au déclencheur du menu.",
    text: "Sélection de texte",
    textNote: "Sélectionnez un passage pour ancrer le popover juste au-dessus.",
    remove: "Supprimer la réunion",
    removeTitle: "Supprimer cette réunion ?",
    which: "Réunion mensuelle de mars",
    cancel: "Annuler",
    removeIt: "Supprimer",
    saveTemplate: "Enregistrer comme modèle",
    templateName: "Nom du modèle",
    weekly: "Point hebdo",
    giveUp: "Annuler",
    save: "Enregistrer",
    actions: "Actions",
    addComment: "Ajouter un commentaire",
    comment: "Commentaire",
    commentText: "Le focus arrive directement ici à la fermeture du menu.",
    passage:
      "Nous mettons à jour le devis pour 40 postes sur un engagement d’un an. Le déploiement démarre la deuxième semaine d’avril, en commençant par l’équipe commerciale pendant quinze jours. Sélectionnez quelques mots ici pour essayer la barre de mise en forme.",
    chosen: "Texte sélectionné",
    bold: "Gras",
    marker: "Surligner",
  },
} satisfies FurtherTexts<typeof import("../../demos/anchored-popover")>;
