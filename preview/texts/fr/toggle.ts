import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "Exemple de base",
    pressed: "Activé",
    pressedTones: "Teintes à l’état actif",
    iconOnly: "Icône seule",
    pressedIcons: "Icônes actives",
    counted: "Avec compteur",
    iconSizes: "Tailles d’icône",
    iconNote:
      "Passez label pour donner un nom accessible à un bouton sans texte.",
    tones: "Teintes",
    tonesNote:
      "Le libellé passe en gras à l’activation sans élargir le bouton.",
    unread: "Non lus",
    pin: "Épingler",
    disabled: "Désactivé",
    sizes: "Tailles",
    star: "Favori",
    filled: "Icône pleine à l’activation",
    filledNote:
      "La prop pressedIcon remplace l’icône au trait par une icône pleine quand le bouton est actif.",
    bookmark: "Marque-page",
    notify: "Notifications",
    mine: "À moi",
    bold: "Gras",
    scene: "Bouton de suivi",
    follow: "Suivre les mises à jour",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle")>;
