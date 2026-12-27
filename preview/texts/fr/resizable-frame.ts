import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Largeur",
    basicNote:
      "Faites glisser la poignée sur le bord pour modifier la largeur, ou double-cliquez dessus pour rétablir la largeur initiale.",
    both: "Largeur et hauteur",
    height: "Hauteur",
    limits: "Tailles minimale et maximale",
    limitsNote:
      "Les propriétés minSize et maxSize limitent les dimensions, tandis que snaps définit les paliers d’aimantation lorsque vous faites glisser la poignée.",
    controlled: "Taille contrôlée",
    disabled: "État désactivé",
    advice: "Bonnes pratiques",
    doText:
      "Utilisez ce cadre pour permettre aux lecteurs de vérifier comment un composant s’adapte à différentes largeurs.",
    dontText:
      "Ne l’utilisez pas pour diviser les volets d’une application : utilisez plutôt Panneaux redimensionnables.",
    letterTitle: "Report du déjeuner d’équipe",
    letterText:
      "Le déjeuner d’équipe prévu jeudi est décalé à vendredi midi et demi à cause de la mise en production. La table au bistrot rue Oberkampf est maintenue.",
    device: "Taille d’appareil",
    phone: "Mobile",
    tablet: "Tablette",
    projects: "Projets",
  },
} satisfies FurtherTexts<typeof import("../../demos/resizable-frame")>;
