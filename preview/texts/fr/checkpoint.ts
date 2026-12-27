import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    withReturn: "Avec restauration",
    scene: "Revenir à un point de reprise",
    sceneNote:
      "Un clic sur le bouton restaure aussitôt l’état sans boîte de confirmation et propose d’annuler.",
    plain: "Base",
    long: "Libellé long",
    name: "Avant la répartition du tableau par service",
    longName:
      "Tableau des ventes d’octobre à décembre avant ventilation par service au lieu du total général",
    returned: "Revenu à l’état avant la répartition du tableau par service",
    undo: "Annuler",
    ask1: "Mets les ventes d’octobre à décembre dans un tableau.",
    answer1:
      "Voici les ventes mensuelles réunies dans un tableau. Décembre est le meilleur mois, en hausse de 14 % par rapport à octobre.",
    ask2: "Maintenant ventile ces chiffres par service.",
    answer2:
      "Voici le détail par service. L’équipe commerciale 1 porte plus de la moitié de la progression.",
  },
} satisfies FurtherTexts<typeof import("../../demos/checkpoint")>;
