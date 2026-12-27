import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Terminé",
    basicNote:
      "Une fois sa tâche finie, le sous-agent affiche sa conclusion et replie ses étapes sur une ligne dépliable.",
    open: "Déplié",
    running: "En cours",
    failed: "Échec",
    scene: "Plusieurs sous-agents",
    again: "Rejouer",
    venue: "Salle",
    venueText: "Trouver une salle de 40 places près de la gare",
    collecting: "Repérage des salles à moins de dix minutes de la gare",
    collected: "12 salles repérées à moins de dix minutes de la gare",
    checking: "Vérification des disponibilités pour le 14 mars",
    checked: "Quatre salles disponibles le 14 mars",
    venueResult:
      "Quatre salles conviennent. La moins chère est la salle 1 de la maison des associations, à 95 € la demi-journée.",
    lunch: "Déjeuner",
    lunchText: "Comparer les plateaux-repas de trois traiteurs",
    looking: "Recherche de traiteurs livrant 40 plateaux-repas",
    looked: "Trois traiteurs trouvés pour 40 plateaux-repas",
    asking: "Vérification de la prise en charge des allergies",
    asked: "Prise en charge des allergies vérifiée",
    comparing: "Comparaison du tarif par plateau",
    compared: "Tarifs par plateau comparés",
    lunchResult:
      "Les trois acceptent d’ajuster le nombre de convives jusqu’à la veille à midi. Un seul propose des menus sans œufs ni gluten.",
    material: "Supports",
    materialText: "Synthétiser les questionnaires de retour de l’an dernier",
    searched: "Formulaires retrouvés dans le dossier partagé",
    locked: "Impossible d’ouvrir le fichier de l’an dernier",
    materialResult:
      "Le fichier est protégé par mot de passe. Camille l’avait créé l’an dernier et devrait pouvoir l’ouvrir.",
  },
} satisfies FurtherTexts<typeof import("../../demos/sub-agent")>;
