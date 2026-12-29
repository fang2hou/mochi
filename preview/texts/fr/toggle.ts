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
    group: "Boutons bascule",
    several: "Sélection multiple",
    joined: "Barre soudée",
    joinedNote: "La prop joined réunit les boutons dans une seule barre.",
    kind: "Catégorie",
    customer: "Clients",
    product: "Produits",
    person: "Contacts",
    term: "Termes",
    format: "Style du texte",
    italic: "Italique",
    underline: "Souligné",
    strike: "Barré",
    sentence: "Cette phrase reflète les styles actifs.",
    groupNote:
      "Par défaut, un seul élément peut être choisi et un second clic annule la sélection.",
    styled: "Mise en forme de texte",
  },
} satisfies FurtherTexts<typeof import("../../demos/toggle")>;
